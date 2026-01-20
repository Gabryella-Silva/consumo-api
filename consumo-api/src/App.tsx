import { useEffect, useState } from "react";

interface Produtos{
  id:number;
  title: string;
}

export default function App(){

  //estado que vai armazenar os dados da Api
  const [produtos, setProdutos] = useState<Produtos[]>([]);

  //executa o carregamento da API
  useEffect(() =>{

    // função assincrona que busca os produtos na API
     const fetchProdutos = async() => {

      // faz a requisição http utilizando o fetch
      const response =await fetch(
        "https://fakestoreapi.com/products"
      );

      // converte a resposta sa API para json
      const data: Produtos[] = await response.json();
    
        setProdutos(data);
     };

     //chamar a função que vai realizar a requisição
     fetchProdutos();
  },[])

  return(
    <div>
      <h1> Lista de Produtos </h1>

      <ul>
        {produtos.map(produto =>(
          <li key={produto.id}>
           
            {produto.title}
             </li>
        ))}
      </ul>
    </div>
  )
}

