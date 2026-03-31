        let n1 = document.getElementById("numero1");
        console.log(n1);
        let n2 = document.getElementById("numero2");
        console.log(n2);
        let n3 = document.getElementById("numero3");
        console.log(n3);
        let res = document.getElementById("resultado");
        console.log(res);

        function Salario_final(){
            let valor_hora = n1.value / 200;
        if (n1.value >= 1 && n2.value === "" && n3.value === "") {
            const resultado = valor_hora;
            res.value = resultado.toFixed(2);
        }
            else if (n1.value >= 1 && n3.value === "") {
                const resultado = (valor_hora * n2.value);
                res.value = resultado.toFixed(2);
            }
                else if (n1.value >= 1 && n2.value === "") {
                    const resultado = (valor_hora * n3.value) * 1.5;
                    res.value = resultado.toFixed(2);
                }
                    else if (n1.value <= 1 && n2.value !== "" && n3.value !== "") {
                        res.value = "Valor inválido";
                    }
                        else {
                            const resultado = ((valor_hora * n2.value)) + (((valor_hora * n3.value) * 1.5));
                            res.value = resultado.toFixed(2);
                        }
        }