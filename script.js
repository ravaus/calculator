
        function key(input){
            let result = document.getElementById("inp")
            result.value += input
        }

        function clearAll(){
            let result = document.getElementById("inp")
            result.value = ""
        }

        function deleteLast(){
            let result = document.getElementById("inp")
            result.value = result.value.slice(0, -1)
        }

        function calculate(){
            let result = document.getElementById("inp")
            try {
                let expression = result.value.replace(/×/g, '*').replace(/÷/g, '/')
                result.value = eval(expression)
            } catch (error) {
                result.value = "Error"
            }
        }

        function power(exp){
            let result = document.getElementById("inp")
            result.value += "**" + exp
        }

        function sqrt(){
            let result = document.getElementById("inp")
            try {
                let currentValue = parseFloat(result.value)
                result.value = Math.sqrt(currentValue)
            } catch (error) {
                result.value = "Error"
            }
        }

        function cbrt(){
            let result = document.getElementById("inp")
            try {
                let currentValue = parseFloat(result.value)
                result.value = Math.cbrt(currentValue)
            } catch (error) {
                result.value = "Error"
            }
        }

        dunc



