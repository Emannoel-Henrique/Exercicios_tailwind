        
        
        
        let n1 = document.getElementById("numero1");
        console.log(n1);
        let res = document.getElementById("resultado");
        console.log(res);

        function Salario_final(){
            let pessoas = n1.value;
        if (pessoas >= 1 && pessoas <= 49) {
            const resultado = pessoas * 4.50;
            res.value = resultado.toFixed(2);
        }
            else if (pessoas >= 50 && pessoas <= 99) {
                const resultado = pessoas * 4.10;
                res.value = resultado.toFixed(2);
            }
                else if (pessoas >= 100 && pessoas <= 149) {
                    const resultado = pessoas * 3.80;
                    res.value = resultado.toFixed(2);
                }
                    else if (pessoas >= 150) {
                        const resultado = pessoas * 3.60;
                        res.value = resultado.toFixed(2);
                    }
                        else {
                            res.value = "Valor inválido";
                        }
        }