let boton=document.getElementById("btn")
let input=document.getElementById("texto")


function crear_notas() {
    if (input.value!="") {
        let notas=document.createElement("div")
        let descripcion=document.createElement("p")
        let activar=document.createElement("button")
        let eliminar=document.createElement("button")
        
        descripcion.textContent=input.value

        notas.style.backgroundColor="rgba(0, 0, 0, 0.205)"
        notas.style.padding="7px"
        notas.style.borderRadius="5px"
        notas.style.color="white"
        notas.style.display="flex"
        notas.style.justifyContent="space-between"
        notas.style.alignItems="center"
        
        activar.textContent="Desactivar"
        activar.style.backgroundColor="#28a745"
        activar.style.color="white"
        activar.style.padding="5px"
        activar.style.borderRadius="5px"
        activar.style.border="none"
        activar.style.cursor = "pointer"

        eliminar.textContent="Eliminar"
        eliminar.style.backgroundColor="#dc3545"
        eliminar.style.color="white"
        eliminar.style.padding="5px"
        eliminar.style.borderRadius="5px"
        eliminar.style.border="none"
        eliminar.style.cursor = "pointer"

        activar.addEventListener("click",()=>{
            if (activar.textContent=="Desactivar") {
                activar.textContent="Activar"
                notas.style.backgroundColor="rgba(0, 0, 0, 0.72)"
                notas.style.opacity="0.5"
                descripcion.style.textDecoration="line-through"
            } else {
                activar.textContent="Desactivar"
                notas.style.backgroundColor="rgba(0, 0, 0, 0.205)"
                notas.style.opacity="1"
                descripcion.style.textDecoration="none"
            }
        })
        
        eliminar.addEventListener("click",()=>{
            notas.remove()
        })

        notas.append(descripcion,activar,eliminar)
        
        document.getElementById("tareas").appendChild(notas)

        input.value=""
    }
}

boton.addEventListener("click", function() {
    crear_notas();
});