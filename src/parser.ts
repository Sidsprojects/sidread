import { Project,JSDocTagStructure,OptionalKind  } from "ts-morph";
import { generateJsDoc } from "./ai";

type AnalyzeOptions = {
  dry?: boolean;
  force?: boolean;
};

function mapToTsMorphTags(
  tags: { tagName: string; comment: string }[]
): OptionalKind<JSDocTagStructure>[] {
  return tags.map(tag => {
    if (tag.tagName === "param") {
      // {CreateFeedbackDto} data - description
      return {
        tagName: "param",
        text: tag.comment
      };
    }

    if (tag.tagName === "returns" || tag.tagName === "return") {
      return {
        tagName: "returns",
        text: tag.comment
      };
    }

    return {
      tagName: tag.tagName,
      text: tag.comment
    };
  });
}

function parseJsDoc(jsDoc: string) {
  const cleaned = stripCodeFences(jsDoc);

  const lines = cleaned
    .replace(/^\/\*\*|\*\/$/g, "")
    .split("\n")
    .map(l => l.replace(/^\s*\*\s?/, "").trim())
    .filter(Boolean);

  let descriptionLines: string[] = [];
  const tags: { tagName: string; comment: string }[] = [];

  for (const line of lines) {
    if (line.startsWith("@")) {
      const match = line.match(/^@(\w+)\s+(.*)$/);
      if (!match) continue;

      tags.push({
        tagName: match[1],
        comment: match[2]
      });
    } else {
      descriptionLines.push(line);
    }
  }

  return {
    description: descriptionLines.join(" "),
    tags
  };
}


function stripCodeFences(text: string): string {
  return text
    .replace(/```[a-zA-Z]*\n?/g, "")
    .replace(/```/g, "")
    .trim();
}


function getReadableType(type: import("ts-morph").Type): string {
  if (type.isString()) return "string";
  if (type.isNumber()) return "number";
  if (type.isBoolean()) return "boolean";

  // arrays
  if (type.isArray()) {
    const elementType = type.getArrayElementType();
    if (!elementType) return "object";

    const elementSymbol = elementType.getSymbol();
    const elementName = elementSymbol?.getName();

    return elementName ? `${elementName}[]` : "object[]";
  }

  // DTO / class / interface
  const symbol = type.getSymbol();
  if (symbol) return symbol.getName();

  // inline object, unions, unknowns
  return "object";
}


export async function analyzeFile(
  filePath: string,
  options: AnalyzeOptions = {}
) {
  const project = new Project({
    tsConfigFilePath: "tsconfig.json"
  });

  const sourceFile = project.addSourceFileAtPath(filePath);

  console.log(`\nAnalyzing file: ${filePath}\n`);

  /* ---------- FREE FUNCTIONS ---------- */

  await Promise.all(
    sourceFile.getFunctions().map(async fn => {
      // if (fn.getJsDocs() && !options.force) return;

      const jsDoc = await generateJsDoc({
        name: fn.getName() || "anonymousFunction",
        params: fn
          .getParameters()
          .map(p => {
           const typeName = getReadableType(p.getType());
           return `${p.getName()} ${typeName}`;
          }),
        returnType: fn.getReturnType().getText(),
        decorators: [],
        context: "function"
      });

      const parsed = parseJsDoc(jsDoc);

      if (!parsed.description) return;

      fn.addJsDoc({
        description: parsed.description,
        tags: mapToTsMorphTags(parsed.tags)
      });
    })
  );

  /* ---------- CLASSES & METHODS ---------- */

  await Promise.all(
    sourceFile.getClasses().map(async cls => {
      await Promise.all(
        cls.getMethods().map(async method => {
          // if (method.getJsDocs() && !options.force) return;

          const decorators = method.getDecorators().map(d => d.getName());

          const params = method
            .getParameters()
            .map(p => {
               const typeName = getReadableType(p.getType());
               return `${p.getName()} ${typeName}`;
            });

          const returnType = method.getReturnType().getText();

          const context: "controller" | "service" =
            ["Post", "Get", "Put", "Delete", "Patch"].some(d =>
              decorators.includes(d)
            )
              ? "controller"
              : "service";

          const jsDoc = await generateJsDoc({
            name: method.getName(),
            params,
            returnType,
            decorators,
            context
          });
          const parsed = parseJsDoc(jsDoc);
          console.log("Parsed Result of JsDoc:- ",parsed)

          if (!parsed.description) return;

          method.addJsDoc({
            description: parsed.description,
            tags: mapToTsMorphTags(parsed.tags)
          });
        })
      );
    })
  );

  /* ---------- SAVE ---------- */

  if (options.dry) {
    console.log("Dry run enabled — no files modified.\n");
    return;
  }

  await sourceFile.save();
  console.log("AI-generated JSDoc injected successfully.\n");
}
