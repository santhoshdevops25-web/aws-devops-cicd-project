const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send(`
    <html>
    <head>
        <title>AWS DevOps CI/CD</title>
        <style>
            body{
                font-family:Arial;
                background:#232F3E;
                color:white;
                text-align:center;
                padding-top:80px;
            }
            h1{
                color:#FF9900;
            }
            .box{
                width:700px;
                margin:auto;
                background:#2E3B4E;
                padding:30px;
                border-radius:10px;
            }
            ul{
                text-align:left;
                display:inline-block;
                font-size:20px;
            }
        </style>
    </head>

    <body>

    <div class="box">

    <h1>AWS DevOps CI/CD Pipeline</h1>

    <h2>Successfully Deployed 🚀</h2>

    <ul>
        <li>Terraform</li>
        <li>Ansible</li>
        <li>Docker</li>
        <li>Amazon ECR</li>
        <li>Jenkins</li>
        <li>EC2</li>
        <li>Nginx</li>
    </ul>

    <p>Project Created by Santhosh</p>

    </div>

    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log("Application Started...");
});
