
import { useState, useEffect } from "react";
import { db, auth } from "./data/fireBaseConection";
import {doc, setDoc, collection, addDoc, getDoc, getDocs, updateDoc, deleteDoc, onSnapshot} from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import './styles/app.css';



export default function App(){
const [titulo, setTitulo] = useState('');
const [autor, setAutor] = useState('');
const [posts, setPosts] = useState([]);
const [email, setEmail] = useState('');
const [senha, setSenha] = useState('');

// Editar por ID 
const [idPost, setIdpost] = useState('');

// useEffect

useEffect(()=>{
  async function loadPosts() {
    const unseb = onSnapshot(collection(db, "posts"), (snapshot) =>{
      let listaPost = [];

      snapshot.forEach((doc)=>{
        listaPost.push({
          id: doc.id,
          titulo: doc.data().titulo,
          autor: doc.data().autor,
        })
      })

      setPosts(listaPost);

    })
  }
  loadPosts();

},[])

  async function cadastrar(){
    // DESSA FORMA ID É COLOCADO MANUALMENTE
    // await setDoc(doc(db, "posts", "12345"),{
    //   titulo: titulo,
    //   autor: autor,
    // })  
    
    // .then(()=> {
    //     console.log("DADOS REGISTRADO NO BANCO!")
    // })

    // .catch((error)=>{
    //     console.log("GEROU ERRO " + error);

    // })

    //ESSA FORMA GERA ID AUTOMÁTICO
    await addDoc(collection(db, "posts"),{
      titulo: titulo,
      autor: autor,
    })

    .then(()=> {
      console.log("CADASTRO REALIZADO COM SUCESSO")
      setTitulo('');
      setAutor('');
    })

    .catch((error)=>{
      console.log("ERRO " + error )
    })
  }


  async function buscarPost(){

    //Busca post por ID manualmente
    // const postRef = doc(db, "posts", "oBvbxtxGGsqIkZjOK3ke");

    // await getDoc(postRef)
    // .then((snapshot)=>{
    //   setTitulo(snapshot.data().titulo)
    //   setAutor(snapshot.data().autor)
    // })

    // .catch((error)=>{
    //   console.log("Erro ao buscar" + error)
    // })

    
    // Buscando vários posts
    const postRef = collection(db, "posts")
    await getDocs(postRef)
    .then((snapshot)=>{
      let lista = [];

      snapshot.forEach((doc)=>{
        lista.push({
          id: doc.id,
          titulo: doc.data().titulo,
          autor: doc.data().autor,
        })
      })

      setPosts(lista);
    })

    .catch((error)=>{
      console.log("DEU ALGUM ERRO AO BUSCAR "+ error)

    })


  }


  //Editar Post
  async function editarPost(){
    const docRef = doc(db, "posts", idPost)
    await updateDoc(docRef, {
      titulo: titulo,
      autor: autor
    })

    .then(()=>{
      console.log("POST ATUALIZADO")
      setIdpost('');
      setTitulo('')
      setAutor('');
    })

    .catch(()=>{
      console.log("Algo deu errado: ")
    })
  }


// Excluir Post

async function  excluirPost(id){
  const docRef = doc(db, "posts", id)
  await deleteDoc(docRef)
  .then(()=>{
    alert("Item deletado com sucesso!")
  
    
  })

  .catch(()=>{
    alert("Algo deu errado ao deletar item!")
  })

}


// CRIANDO NOVO USUÁRIO
async function novoUsuario(){
  await createUserWithEmailAndPassword(auth, email, senha)

  .then(() =>{
    alert("Usuário cadastrado com sucesso!")
    setEmail('');
    setSenha('')
  })

  .catch((error)=>{
    if(error.code === 'auth/weak-password'){
    alert("Senha ,muito fraca")
    } else if(error.code === 'auth/email-already-in-use'){
      alert("Email já existe!")
    }
  })
}

  return (
    <>
    <div>
      <h1>React + FireBase</h1>

      <div className="container">
        <h2>Usuários</h2>
        <label>Email</label>
        <input
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Digite um email" />
        <br />

        <label>Senha</label>
        <input
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        placeholder="Digite sua senha" />
        <br />

        <button onClick={novoUsuario}>Cadastrar Usuário</button>
      </div>

      <br />
      <hr />

      <div className="container">
        <h2>Posts</h2>
        <label htmlFor="id">ID do Post</label>
        <input 
        type="text"
        name="id"
        id="id"
        placeholder="Digite o ID do post"
        value={idPost}
        onChange={(e) => setIdpost(e.target.value)}
        />
        <br />


        <label htmlFor="titulo">Título</label>
        <textarea
        name="titulo"
        id="titulo" 
        type="text" 
        placeholder="Digite o título"
        value={titulo}
        onChange={(e)=> setTitulo(e.target.value) }
        />

        <label htmlFor="autor">Autor</label>
        <input 
        type="text" 
        name="autor" 
        id="autor"  
        placeholder="Autor do post"
        value={autor}
        onChange={(e)=> setAutor(e.target.value)}
        />

        <button onClick={cadastrar}>Cadastrar</button>
        <button onClick={buscarPost}>Buscar Post</button>
        <button onClick={editarPost}>Atualizar Post</button>
        <ul>
          {posts.map((post) =>{
            return(
              <li key={post.id}>
                <span>ID: {post.id}</span><br />
                <span>Título: {post.titulo}</span><br />
                <span>Autor: {post.autor}</span><br />
                <button onClick={()=> excluirPost(post.id)} >Excluir</button><br /><br />

              </li>
            )            
          })}
        </ul>

      </div>
    </div>
    </>
  )
}