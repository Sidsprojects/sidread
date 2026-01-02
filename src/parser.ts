import {Project, SyntaxKind} from "ts-morph"
import { generateJsDoc } from './ai'
    
export async function analyzeFile(filePath: string) {
    const project = new Project({
        tsConfigFilePath: "tsconfig.json" 
    })

    const sourceFile = project.addSourceFileAtPath(filePath)

    console.log(`Analysing file at..  /${filePath}`)   

    //Used for the free functions
    sourceFile.getFunctions().forEach(fn => {
        //used for the name of the funtion
        console.log("Function: ",fn.getName())

        //Used for the params used in the funtion
        console.log("Params: ",
            fn.getParameters().map(p => `${p.getName()}: ${p.getType().getText()}`)
        )

        //used for the return type of the function
        console.log("Return Type: ",
            fn.getReturnType().getText()
        )

        console.log('\n-----------------\n')
    })

    //Used for the classes and their methods
    sourceFile.getClasses().forEach(cls => {
        cls.getMethods().forEach(method => {
            console.log("Method: ", method.getName());

            const decorators = method.getDecorators().map(d => d.getName())

            //used to display the decorators used in the method
            console.log(`Decorators:, ${decorators.length ? decorators.join(", ") : "None"}`)
            
            //Used to display the Params used in the methoc
            console.log(`Params: `, `${method.getParameters().forEach(p => `${p.getName()}:${p.getType().getText()}`)}`)

            console.log(`Return Type: `, `${method.getReturnType().getText()}`)
            
            console.log('---------------------')
        })
    })
}