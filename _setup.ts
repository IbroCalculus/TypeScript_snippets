/*

Create an empty project, i.e: "my_project"
Create folders: src (for source code), and dist (for compiled code)

============ Initialize project (package.json file) ============
        cmd > npm init -y


============ Install TypeScript ============
Either: cmd > npm install typescript@latest --save-dev         (Install locally. RECOMMENDED)
Or:     cmd > npm install -g typescript@latest                 (Install globally)

        cmd > tsc --version  (OR npx tsc --version)            (Check typescript version) 


============= Initialize a TypeScript config file (Create tsconfig.json) ===========
        cmd > tsc --init     (OR npx tsc --init)



============== package.json configuration ==================

        "scripts": {
            "build": "tsc -p tsconfig.json",
            "dev": "tsc -w -p tsconfig.json"
        }

        "type": "module",



============== tsconfig.json configuration (Copy and Replace) ==================

{
  // Visit https://aka.ms/tsconfig to read more about this file
  "compilerOptions": {
    // File Layout
    "rootDir": "./src",
    "outDir": "./dist",

    // Environment Settings
    // See also https://aka.ms/tsconfig/module
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "target": "es2020",
    "types": [],
    // For nodejs:
    // "lib": ["esnext"],
    // "types": ["node"],
    // and npm install -D @types/node

    // Other Outputs
    "sourceMap": false,
    "declaration": false,
    "declarationMap": false,

    // Stricter Typechecking Options
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "useUnknownInCatchVariables": true,

    // Style Options
    // "noImplicitReturns": true,
    // "noImplicitOverride": true,
    // "noUnusedLocals": true,
    // "noUnusedParameters": true,
    // "noFallthroughCasesInSwitch": true,
    // "noPropertyAccessFromIndexSignature": true,

    // Recommended Options
    "strict": true,
    "jsx": "react-jsx",
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}


*/



/*
================ Running TypeScript Code ==================

-To compile your TypeScript code (from Typescript to JavaScript), run the following command in your project directory:

    cmd > tsc OR npx tsc  
    
    NB: use > tsc --watch instead to watch for changes in the .ts and recompile the .js automatically when files are saved. Ctrl+C to end)

     - This will compile all TypeScript files in your project (including subdirectories) into JavaScript files in the "dist" directory.
     - The "outDir" option in the tsconfig.json file can be used to specify a different output directory.

     - similarly, you can watch for nodejs changes by running: > node --watch dist/{file_name}.js, ie: > node --watch dist/index.js


*/
