function lanciaDado() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const probabilita = Math.random();

            if (probabilita < 0.2) {
                reject("Il dado si è incastrato!");
                return;
            }

            const numero = Math.floor(Math.random() * 6) + 1;
            resolve(numero);

        }, 3000);
    });
}

lanciaDado()
    .then(numero => {
        console.log("È uscito:", numero);
    })
    .catch(errore => {
        console.error("Errore:", errore);
    });
