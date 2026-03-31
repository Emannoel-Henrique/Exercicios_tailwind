        
        
        
        let n1 = document.getElementById("numero1");
        console.log(n1);
        let res = document.getElementById("resultado");
        console.log(res);

        function Salario_final(){
            let salario = n1.value;
        if (salario <= 1200 && salario >= 0) {
            const resultado = salario * 1.16;
            res.value = resultado.toFixed(2);
        }
            else if (salario >= 1200.01 && salario <= 2100) {
                const resultado = salario * 1.13;
                res.value = resultado.toFixed(2);
            }
                else if (salario >= 2100 && salario <= 3000) {
                    const resultado = salario * 1.10;
                    res.value = resultado.toFixed(2);
                }
                    else if (salario >= 3000.01) {
                        const resultado = salario * 1.05;
                        res.value = resultado.toFixed(2);
                    }
                        else {
                            res.value = "Valor inválido";
                        }
        }