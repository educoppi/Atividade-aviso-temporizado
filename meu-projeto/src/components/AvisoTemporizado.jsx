import { useEffect, useState } from "react";

function AvisoTemporizado (){
    const [mensagemVisivel, setMensagemVisivel ] = useState(true);

    useEffect(() => {
        const temporizador = setTimeout(() => {
            setMensagemVisivel(false);
        }, 3000);


        return () => {
            clearTimeout(temporizador);
        }

    }, []); // apenas colocaria aqui "mensagemVisivel" se eu quisesse que o codigo fosse executado sempre  
            // que "mensagemVisivel" mudar de estado
            // da forma que está, o código do useEffect é executado uma vez após renderizar o componente.

    return (
        <>
        {mensagemVisivel && <h1>Bem-vindo!</h1>}
        </>
    )
}

export default AvisoTemporizado;