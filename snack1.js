function getPostTitle(id) {
    return fetch(`https://dummyjson.com/posts/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Errore nella richiesta");
            }
            return response.json();
        })
        .then(data => data.title);
}

getPostTitle(1)
    .then(title => {
        console.log("Titolo:", title);
    })
    .catch(error => {
        console.error("Errore:", error);
    });
