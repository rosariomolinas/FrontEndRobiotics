
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { apiFetch } from "./services/api";

const API = process.env.REACT_APP_API_URL + "/usuarios";
function ChangePass(props) {
    const [user, setUser] = useState("")
    const [passwordOld, setPasswordOld] = useState("")  
    const [passwordNew, setPasswordNew] = useState("")  
    const [message, setMessage] = useState("")  

    const navigate = useNavigate()

    async function handleChgLogin(e){
       console.log("ingreso change pass");
      
      try {
         
          var options = {
            method: 'PUT',
            headers: {
            'Content-Type': 'application/json'
            },
            mode: 'cors',
            credential : 'include',
           //credential : 'same-origin',
            //body : {},
            //body: {"user":"mark", "password" : "mar1"},
            body: JSON.stringify({"user" : user, "passwordold" : passwordOld,  "passwordnew" : passwordNew}),
            };
         console.log("llamar change pass");
          apiFetch( `${API}/pwdUpdate`, options)
          .then( response => 
               { 
                const data = response.json();

             if(data)
             {
              //props.newToken(data.token);
              navigate('/')
             }
             else
             {
              setMessage(data.message);
             }
            
            
          })
         // navigate('/')
      } catch (error) {
          console.log(error);
          
      }
  }


  return (

  

<div class="modal fade show d-block" id="loginModal" data-show="true" tabIndex="-1" role="dialog" aria-labelledby="loginModalLabel" aria-hidden="false">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="confirmModalLabel">Ingreso al sistema:</h5>
        <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
          <div id="loginModalBody" class="modal-body">
              <div class="form-group">
                  <label for="exampleInputEmail1">Usuario </label>
                  <input type="email" class="form-control" id="inpUser" onChange={e => {setUser(e.target.value)}}    aria-describedby="emailHelp" placeholder="Ingrese su usuario"/>
              </div>
              <div class="form-group">
                  <label for="exampleInputPassword1">Password anterior</label>
                  <input type="password" class="form-control" id="inpPwdold" onChange={e => {setPasswordOld(e.target.value)}} placeholder="Passwordold"/>
              </div>
              <div class="form-group">
                  <label for="exampleInputPassword1">Password nueva</label>
                  <input type="password" class="form-control" id="inpPwdnew" onChange={e => {setPasswordNew(e.target.value)}} placeholder="Passwordnew"/>
              </div>              
              <div class="form-group text-danger">
                  <label id="log_message">{message}</label>
              </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" >Cancelar</button>
            <button type="button" id="btnconfirm" data-bs-confirm="" onClick={handleChgLogin } class="btn btn-primary">Confirmar</button>
          </div>

    </div>
  </div>
</div>  






  );
}

export default ChangePass;
