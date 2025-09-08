let string = "";
let buttons = document.querySelectorAll('.button');

Array.from(buttons).forEach((button) => {
    button.addEventListener("click", (e) => {
        const value = e.target.innerHTML;

        if (value === '=') {
            try {
                string = eval(string);
            } catch {
                string = "Error";
            }
            document.querySelector('#display').value = string;
        } else if (value === 'c') {
            string = "";
            document.querySelector('#display').value = string;
        } else if (value === 'm+' || value === 'm-') {
            alert("Memory functions not implemented yet.");
        } else {
            string += value;
            document.querySelector('#display').value = string;
        }
    });
});
