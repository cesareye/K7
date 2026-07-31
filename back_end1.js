const express = require('express');
const app = express();
const porta = 8080;

app.use(express.json());

app.get('/temperatura/:celsius', (req, res) => {
    const { celsius } = req.params;
    const fahrenheit = (parseFloat(celsius) * 1.8) + 32;
    
    res.status(200).json({
        celsius: parseFloat(celsius),
        fahrenheit: fahrenheit
    })

})

app.get('/somar', (req, res) => {
  const { num1, num2 } = req.query;

  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  if (isNaN(n1) || isNaN(n2)) {
    return res.status(400).json({ 
      erro: "Por favor, forneça dois números válidos nos parâmetros num1 e num2." 
    });
  }

  const resultado = n1 + n2;

  res.status(200).json({
    num1: n1,
    num2: n2,
    resultado: resultado
  })

})


app.listen(porta, ()=> {console.log("server aberto com sucesso!!")})
