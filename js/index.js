var sName = document.getElementById("siteName")
var sUrl = document.getElementById("siteUrl")
  var boxMsg = document.getElementById("box-alert")
  var overLay = document.getElementById("dark")
var allBookMark = []

if(localStorage.getItem("bookMark")){
allBookMark = JSON.parse(localStorage.getItem("bookMark"))
displayBookMark()
}

function addBookMark() {

    
if (validateName() == true && validateUrl() == true ) {

   var bookMark = {
    name : sName.value,
    url : sUrl.value,
}
allBookMark.push(bookMark)
localStorage.setItem("bookMark" , JSON.stringify(allBookMark))
displayBookMark()
sName.value = ""
sUrl.value = ""
sName.classList.remove("is-valid")
sUrl.classList.remove("is-valid")
}
else{
sName.classList.remove("is-invalid")
boxMsg.classList.remove("d-none")
overLay.classList.remove("d-none")
overLay.classList.add("z-2")
boxMsg.classList.add("z-3")

}
}
function removeOverlay(){
 boxMsg.classList.add("d-none")
overLay.classList.add("d-none")
}

function displayBookMark(){
    var cartona = ""

  for (let i = 0; i < allBookMark.length; i++) {
   cartona += `
    <tr>
      <td>${i+1}</td>
      <td>${allBookMark[i].name}</td>
      <td>
        <button onclick" onclick="visitBookMark('${allBookMark[i].url}')""  class="btn visit">
                    <i class="fa-solid fa-eye pe-2"></i> Visit
                  </button>
      </td>
      <td>
      <button onclick="deleteBookMark(${i})" class="btn delete ">
                    <i class="fa-solid fa-trash-can"></i> Delete
                  </button>
      </td>
    </tr>  
   `
    
  }
  document.getElementById("myTable").innerHTML = cartona
}


function deleteBookMark(Index) {
  
  allBookMark.splice(Index , 1)
  localStorage.setItem("bookMark" , JSON.stringify(allBookMark))
  displayBookMark()
}


function visitBookMark(url) {
  
if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  window.open(url, "_blank"); 
}


function validateName(){
  var name = sName.value ;
  var pattern = /^[\w'\-,.][^0-9_!¡?÷?¿\\+=@#$%ˆ&*(){}|~<>;:[\]]{2,30}$/;

  if(pattern.test(name)){

     sName.classList.remove("is-invalid")
     sName.classList.add("is-valid")
     return true
  }
  else{
    sName.classList.remove("is-valid")
    sName.classList.add("is-invalid")
    return false
  }
}
  
function validateUrl(){
  var url = sUrl.value ;
  var pattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/[^\s]*)?$/;

  if(pattern.test(url)){
     sUrl.classList.remove("is-invalid")
     sUrl.classList.add("is-valid")
     return true
  }
  else{
    sUrl.classList.remove("is-valid")
    sUrl.classList.add("is-invalid")
    return false
  }
}