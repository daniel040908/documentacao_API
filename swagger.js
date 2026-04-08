import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition: {
        openai: "3.0.0",
        info: {
            title:"API em nodejs com EXPRESS",
            version:"1.0.0",
            describe:"meu primeiro projeto com swaggger"
        },
        servers:[
            {
                url:"http://localhost:5000"
            }
        ]
    },
    apis:["./server.js", "./routes/usuarios.js"]

    

};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec