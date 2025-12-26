var btnAdd = document.querySelector(".btnAdd");
var bubling = document.querySelector(".bubling");
var close = document.querySelector("#close");

var userName = document.querySelector(".userName");
var userPhone = document.querySelector(".userPhone");
var userEmail = document.querySelector(".userEmail");
var userAddress = document.querySelector(".userAddress");
var usergrop = document.querySelector(".usergrop");
var userMessage = document.querySelector(".userMessage");
var Favorite = document.querySelector("#Favorite");
var Emergency = document.querySelector("#Emergency");
var btnClose = document.querySelector(".btn-colser");
var btnSave = document.querySelector(".btn-save");
var btnUpdeta = document.querySelector(".btn-updata");
var conent = document.querySelector("#conent");
var found = document.querySelector(".found");
var searcher = document.querySelector(".search");
var inputFile = document.querySelector(".input-file");
var desinFavorites = document.querySelector(".Favorites");
var desingEmergency = document.querySelector(".Emergency");
var total = document.getElementById("total");
var fpluse = document.getElementById("fpluse");
var epluse = document.getElementById("epluse");
var foundfover = document.getElementById("foundfover");
var foundemer = document.getElementById("foundemer");
var iconstar = "";
var iconhard = "";
var boxStar = "";
var boxHeard = "";
var favorit;
var emergency;
var resalte = -1;
var imgPath = "";

{
  btnAdd.addEventListener("click", function () {
    bubling.classList.add("d-block");
    bubling.classList.remove("d-none");
  });
  close.addEventListener("click", bopab);
  btnClose.addEventListener("click", bopab);
  function bopab() {
    bubling.classList.remove("d-block");
    bubling.classList.add("d-none");
  }
}

var allphones = [];
if (localStorage.getItem("phones")) {
  allphones = JSON.parse(localStorage.getItem("phones"));
  if (allphones.length != 0) {
    found.classList.add("d-none");
    total.innerHTML = allphones.length;
  } else {
    total.innerHTML = "0";
  }
  displayphone();
}
btnSave.addEventListener("click", function (eo) {
  addphone();
});
function addphone() {
  if (!vaildphoneName()) {
    Swal.fire({
      icon: "error",
      title: "Oops... this not name",
      text: "Something went wrong!",
    });
    return;
  } else if (!vaildphoneNumber()) {
    Swal.fire({
      icon: "error",
      title: "Oops... this not number",
      text: "Something went wrong!",
    });
    return;
  } else if (!vaildphoneEmail()) {
    Swal.fire({
      icon: "error",
      title: "Oops... this not email",
      text: "Something went wrong!",
    });
    return;
  } else if (!vaildphoneAddress()) {
    Swal.fire({
      icon: "error",
      title: "Oops... this not addres",
      text: "Something went wrong!",
    });
    return;
  } else {
    Swal.fire({
      title: "add Phone",
      icon: "success",
      draggable: true,
    });
  }

  if (inputFile.files.length > 0) {
    imgPath = "images/" + inputFile.files[0].name;
  } else {
    imgPath = "images/avatar-4.jpg";
  }

  allphones.push({
    pname: userName.value,
    pnumber: userPhone.value,
    pemail: userEmail.value,
    paddress: userAddress.value,
    pgroup: usergrop.value,
    pmessage: userMessage.value,
    pfavorite: Favorite.checked,
    pemergency: Emergency.checked,
    pImge: imgPath,
  });
  if (allphones.length > 0) {
    found.classList.add("d-none");
  } else {
    found.classList.remove("d-none");
  }
  displayphone();
  removeValueInput();
  bopab();
  localStorage.setItem("phones", JSON.stringify(allphones));
}

function removeValueInput() {
  userName.value = null;
  userPhone.value = null;
  userEmail.value = null;
  userAddress.value = null;
  usergrop.value = "Select Group";
  userMessage.value = null;
  Favorite.checked = false;
  Emergency.checked = false;
}

function displayphone() {
  var cartona = "";
  favorit = 0;
  emergency = 0;

  for (var i = 0; i < allphones.length; i++) {
    if (allphones[i].pfavorite == true) {
      favorit++;
      fpluse.innerHTML = favorit;
        
    }
    if (allphones[i].pemergency == true) {
      emergency++;
      epluse.innerHTML = emergency;
    }
    cartona += card(i);
  }
  conent.innerHTML = cartona;
  displayFavorites();
  displayEmergency();
}

function delet(index) {
  allphones.splice(index, 1);
  total.innerHTML = allphones.length;
  if (allphones.length <= 0) {
    found.classList.remove("d-none");
  }
  localStorage.setItem("phones", JSON.stringify(allphones));
  displayphone();
}

function displayFavorites() {
  foundfover.innerHTML = `<span class="text-center d-block py-3 text-secondary notfound">Not found</span>`;
  for (let i = 0; i < allphones.length; i++) {
    if (allphones[i].pfavorite) {
      foundfover.innerHTML += `
      <div class="bg-white rounded-4 p-3">
                                        <div class="d-flex justify-content-start align-items-center gap-3 my-2 mx-1">
                                            <div class="w-55p h-55p bg-danger rounded-3 position-relative shadow imges">

                                                <img src="images/baklava.jpg" class="rounded-3" width="55px"
                                                    height="55px" alt="this is phone" />
                                            </div>
                                            <div class="">
                                                <b>${allphones[i].pname}</b>
                                                <div class="d-flex justify-content-start align-items-center gap-2 ">

                                                    <p class="m-0 text-secondary">${allphones[i].pnumber}</p>
                                                    <span
                                                        class="p-2 bg-primary bg-opacity-25 text-primary rounded-2 fa-2"><i
                                                            class="fa-solid fa-phone"></i></span>
                                                </div>
                                            </div>
                                        </div>
                             
                                </div>`;
      document.querySelector(".notfound").classList.add("d-none");
    }
  }
  localStorage.setItem("phones", JSON.stringify(allphones));
}

function displayEmergency() {
  foundemer.innerHTML = `<span class="text-center d-block py-3 text-secondary not-found">Not found</span>`;
  for (let i = 0; i < allphones.length; i++) {
    if (allphones[i].pemergency) {
      foundemer.innerHTML += `
      <div class="bg-white rounded-4 p-3">
                                <div class="d-flex justify-content-start align-items-center gap-3 my-2 mx-1">
                                             <div class="w-55p h-55p bg-danger rounded-3 position-relative shadow imges">
                            
                                                 <img src="images/baklava.jpg" class="rounded-3" width="55px"
                                                     height="55px" alt="this is phone" />
                                             </div>
                                             <div class="">
                                                 <b>${allphones[i].pname}</b>
                                                 <div class="d-flex justify-content-start align-items-center gap-2 ">
                            
                                                     <p class="m-0 text-secondary">${allphones[i].pnumber}</p>
                                                     <span
                                                         class="p-2 bg-danger bg-opacity-25 text-danger rounded-2 fa-2"><i
                                                             class="fa-solid fa-phone"></i></span>
                                                 </div>
                                             </div>
                                         </div>
                           </div>`;
      document.querySelector(".not-found").classList.add("d-none");
    }
  }
  localStorage.setItem("phones", JSON.stringify(allphones));
}

function starClickeer(index) {
  allphones[index].pfavorite = !allphones[index].pfavorite;
  displayphone();
}
function hardClick(index) {
  allphones[index].pemergency = !allphones[index].pemergency;
  displayphone();
}
function search() {
  var cartona = "";
  for (var i = 0; i < allphones.length; i++) {
    if (
      allphones[i].pname.toLowerCase().includes(searcher.value.toLowerCase()) ||
      allphones[i].pnumber.includes(searcher.value) ||
      allphones[i].pemail.toLowerCase().includes(searcher.value.toLowerCase())
    ) {
      cartona += card(i);
    }
  }
  conent.innerHTML = cartona;
}

function updatedata(index) {
  resalte = index;
  bubling.classList.add("d-block");
  bubling.classList.remove("d-none");
  userName.value = allphones[index].pname;
  userEmail.value = allphones[index].pemail;
  userAddress.value = allphones[index].paddress;
  userPhone.value = allphones[index].pnumber;
  userMessage.value = allphones[index].pmessage;
  usergrop.value = allphones[index].pgroup;
  Favorite.checked = allphones[index].pfavorite;
  Emergency.checked = allphones[index].pemergency;
  imgPath = allphones[index].pImge;
  btnSave.classList.add("d-none");
  btnSave.classList.remove("d-block");
  btnUpdeta.classList.remove("d-none");
  btnUpdeta.classList.add("d-block");
}
function update() {
  allphones[resalte].pname = userName.value;
  allphones[resalte].pemail = userEmail.value;
  allphones[resalte].paddress = userAddress.value;
  allphones[resalte].pmessage = userMessage.value;
  allphones[resalte].pgroup = usergrop.value;
  allphones[resalte].pnumber = userPhone.value;
  allphones[resalte].pfavorite = Favorite.checked;
  allphones[resalte].pemergency = Emergency.checked;
  allphones[resalte].pImge = imgPath;
  btnSave.classList.remove("d-none");
  btnSave.classList.add("d-block");
  btnUpdeta.classList.add("d-none");
  btnUpdeta.classList.remove("d-block");
  userName.value = null;
  userEmail.value = null;
  userAddress.value = null;
  userMessage.value = null;
  usergrop.value = null;
  userPhone.value = null;
  Favorite.checked = false;
  Emergency.checked = false;
  imgPath = null;
  localStorage.setItem("phones", JSON.stringify(allphones));
  displayphone();
  bopab();
  Swal.fire({
    title: "Update data",
    icon: "success",
    draggable: true,
  });
}

function vaildphoneName() {
  var name = userName.value.trim();
  var regex = /^[A-Z][a-z]+\s[a-z]+$/;
  if (regex.test(name)) {
    userName.classList.add("is-valid");
    userName.classList.remove("is-invalid");
    document.getElementById("pnamePhone").classList.remove("d-block");
    document.getElementById("pnamePhone").classList.add("d-none");
    return true;
  } else {
    userName.classList.add("is-invalid");
    userName.classList.remove("is-valid");
    document.getElementById("pnamePhone").classList.add("d-block");
    document.getElementById("pnamePhone").classList.remove("d-none");
    return false;
  }
}
// console.log(!vaildphoneName());
function vaildphoneNumber() {
  var num = userPhone.value.trim();
  var regex = /(010|015|012|011)[0-9]{8}$/;
  if (regex.test(num)) {
    userPhone.classList.add("is-valid");
    userPhone.classList.remove("is-invalid");
    document.getElementById("pNumberPhone").classList.add("d-none");
    document.getElementById("pNumberPhone").classList.remove("d-block");
    return true;
  } else {
    userPhone.classList.add("is-invalid");
    userPhone.classList.remove("is-valid");
    document.getElementById("pNumberPhone").classList.remove("d-none");
    document.getElementById("pNumberPhone").classList.add("d-block");
    return false;
  }
}
function vaildphoneEmail() {
  var num = userEmail.value.trim();
  var regex = /^[A-Za-z]+.[a-z]+[0-9]*@\w+(.com)$/;

  if (regex.test(num)) {
    userEmail.classList.add("is-valid");
    userEmail.classList.remove("is-invalid");
    document.getElementById("pEmailPhone").classList.add("d-none");
    document.getElementById("pEmailPhone").classList.remove("d-block");
    return true;
  } else {
    userEmail.classList.add("is-invalid");
    userEmail.classList.remove("is-valid");
    document.getElementById("pEmailPhone").classList.remove("d-none");
    document.getElementById("pEmailPhone").classList.add("d-block");
    return false;
  }
}
function vaildphoneAddress() {
  var addres = userAddress.value.trim();
  var regex = /^[A-Z]?[a-z]+\s[a-z]{5,15}$/;

  if (regex.test(addres)) {
    userAddress.classList.add("is-valid");
    userAddress.classList.remove("is-invalid");
    document.getElementById("pAddressPhone").classList.add("d-none");
    document.getElementById("pAddressPhone").classList.remove("d-block");
    return true;
  } else {
    userEmail.classList.add("is-invalid");
    userEmail.classList.remove("is-valid");
    document.getElementById("pAddressPhone").classList.remove("d-none");
    document.getElementById("pAddressPhone").classList.add("d-block");
    return false;
  }
}
function card(index) {
  if (allphones[index].pfavorite) {
    boxStar = `
     <span class="position-absolute box-star  text-white bg-warning border border-2 border-white h-30p w-30p rounded-circle d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-star fs-6 "></i>
                                      </span>
    `;
    iconstar = `<i class="fa-solid fa-star text-warning"></i>`;
  } else {
    boxStar = "";
    iconstar = `<i class="fa-regular fa-star"></i>`;
  }
  if (allphones[index].pemergency) {
    boxHeard = `
     <span class="position-absolute box-heart  text-white bg-danger border border-2 border-white h-30p w-30p rounded-circle d-flex justify-content-center align-items-center">
                              <i class="fa-solid fa-heart fs-6"></i>
                                      </span>
    `;
    iconhard = `<i class="fa-solid fa-heart text-danger"></i>`;
  } else {
    boxHeard = "";
    iconhard = `<i class="fa-regular fa-heart"></i>`;
  }
  return `
  <div class="col-md-6 p-3">
                                <div class="bg-white rounded-4 p-3">
                                <div class="d-flex justify-content-start align-items-center gap-3 my-2 mx-1">
                                      <div class="w-55p h-55p bg-danger rounded-3 position-relative shadow imges">
                                     ${boxStar}
                                     ${boxHeard}
                                          <img src="${allphones[index].pImge}" class=" rounded-3" height="100%" width=100% alt="this is phone"/>
                                      </div>
                                            <div class="">
                              <b>${allphones[index].pname}</b>
                                              <div class="d-flex justify-content-start align-items-center gap-2 ">
                          <span
                                                    class="p-2 bg-primary bg-opacity-25 text-primary rounded-2 fa-2"><i
                                          class="fa-solid fa-phone"></i></span>
                            <p class="m-0 text-secondary">${allphones[index].pnumber}</p>
                            </div>
                                    </div>
                                    </div>
                                        <div class="d-flex justify-content-start align-items-center gap-2 my-2 mx-1">
                                      <span
                                                class="d-inline-flex justify-content-center h-30p w-30p rounded-2 align-items-center bg-primary bg-opacity-25"><i
                                                    class="fa-solid fa-envelope text-blue"></i></span>
                                            <p class="m-0">${allphones[index].pemail}</p>
                                        </div>
                                        <div class="d-flex justify-content-start align-items-center gap-2 my-2 mx-1">
                                            <span
                                                class="bg-green d-inline-flex justify-content-center align-items-center h-30p w-30p rounded-3 text-green "><i
                                                    class="fa-solid fa-location-dot"></i></span>
                                            <p class="m-0">${allphones[index].paddress}</p>
                                        </div>
                                        <div>
                                            <b
                                                class="bg-primary bg-opacity-10 p-2 rounded-1 text-primary my-2 d-inline-block mx-1">${allphones[index].pgroup}</b>
                                        </div>
                                        <div
                                            class="d-flex justify-content-between align-items-center border-top border-secondary border-opacity-25 bg-light py-2 bg-opacity-10">
                                            <div class="tel">
                                                <a title="Call" href="tel:01017374823"
                                                    class="d-inline-flex justify-content-center align-items-center w-30p bg-primary bg-opacity-10 h-30p rounded-2 text-green me-2  cursor"><i
                                                        class="fa-solid fa-phone"></i></a>
                                                <span
                                                    class="d-inline-flex justify-content-center align-items-center w-30p bg-primary bg-opacity-10 text-blue h-30p rounded-2   cursor"><i
                                                        class="fa-solid fa-envelope"></i></span>
                                            </div>
                                            <div
                                                class="delete w-50 d-flex justify-content-between align-items-center text-secondary">
                                                <span
                                                    class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p click-star rounded-1" onclick="starClickeer(${index})" id="star">${iconstar}</span>
                                                <span
                                                    class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p click-heart rounded-1" onclick="hardClick(${index})">${iconhard}</span>
                                                <span
                                                    class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p rounded-1" onclick="updatedata(${index})"> 
                                                  <i class="fa-solid fa-pen"></i></span>
                                                <span
                                                    class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p rounded-1"onclick="delet(${index})" ><i
                                                        class="fa-solid fa-trash"></i></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
  `;
}

// var resulte = -1;

// var phone = [];
// if (localStorage.getItem("phones")) {
//   phone = JSON.parse(localStorage.getItem("phones"));
//   displayphone();
//   if (phone.length !== 0) {
//     found.classList.add("d-none");
//   } else {
//     found.classList.remove("d-none");
//   }
// }
// btnSave.addEventListener("click", function () {
//   addphone();
//   displayphone();
//   removevalueInput();
//   bopab();
//   if (phone.length !== 0) {
//     found.classList.add("d-none");
//   } else {
//     found.classList.remove("d-none");
//   }
// });
// function removevalueInput() {
//   userName.value = null;
//   userPhone.value = null;
//   userEmail.value = null;
//   userAddress.value = null;
//   userAddress.value = null;
//   userAddress.value = null;
//   userAddress.value = null;
//   usergrop.value = "Select";
//   userMessage.value = null;
//   Favorite.checked = false;
//   Emergency.checked = false;
//   inputFile.value = "";
// }
// function addphone() {
//   if (
//     !vaildphoneName() &&
//     !vaildphoneNumber() &&
//     !vaildphoneEmail() &&
//     !vaildphoneAddress()
//   ) {
//     const Toast = Swal.mixin({
//       toast: true,
//       position: "top-end",
//       showConfirmButton: false,
//       timer: 3000,
//       timerProgressBar: true,
//       didOpen: (toast) => {
//         toast.onmouseenter = Swal.stopTimer;
//         toast.onmouseleave = Swal.resumeTimer;
//       },
//     });
//     Toast.fire({
//       icon: "success",
//       title: "Signed in successfully",
//     });
//     alert("not vilid");
//   }

//   var imgsrc = inputFile.files[0]
//     ? "images/" + inputFile.files[0].name
//     : "images/avatar-4.jpg";
//   var duplice = false;
//   for (var i = 0; i < phone.length; i++) {
//     if (phone[i].pPhone === userPhone.value) {
//       duplice = true;
//       break;
//     }
//   }
//   if (duplice) {
//     Swal.fire({
//       title: "alert ⚠️",
//       text: "This number is already on the cards.",
//       icon: "error",
//       confirmButtonText: "Okay",
//     });
//     return;
//   }
//   phone.push({
//     pName: userName.value.trim(),
//     pPhone: userPhone.value.trim(),
//     pEmail: userEmail.value.trim(),
//     pAddress: userAddress.value.trim(),
//     pgrop: usergrop.value,
//     pFavorite: Favorite.checked,
//     pEmergency: Emergency.checked,
//     pImg: imgsrc,
//   });

//   localStorage.setItem("phones", JSON.stringify(phone));
//   Swal.fire({
//     title: "Add",
//     text: "This number is already on the cards.",
//     icon: "success",
//     confirmButtonText: "Okay",
//   });
// }

// function displayphone() {
//   var carton = "";
//   for (var i = 0; i < phone.length; i++) {
//     carton += cardphone(i);
//   }
//   conent.innerHTML = carton;
// }

// function delet(index) {
//   Swal.fire({
//     title: "Are you sure?",
//     text: "This card will be deleted",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonText: "Yes, delete",
//     cancelButtonText: "cancellation",
//   }).then((result) => {
//     if (result.isConfirmed) {
//       phone.splice(index, 1);
//       localStorage.setItem("phones", JSON.stringify(phone));
//       displayphone();

//       if (phone.length !== 0) {
//         found.classList.add("d-none");
//       } else {
//         found.classList.remove("d-none");
//       }

//       Swal.fire("Deleted!", "", "success");
//     }
//   });
// }

// function search() {
//   var userphoner = searcher.value;
//   var carton = "";
//   for (var i = 0; i < phone.length; i++) {
//     if (
//       phone[i].pName.toLowerCase().includes(userphoner.toLowerCase()) ||
//       phone[i].pEmail.toLowerCase().includes(userphoner.toLowerCase()) ||
//       phone[i].pPhone.toLowerCase().includes(userphoner.toLowerCase())
//     ) {
//       carton += cardphone(i);
//     }
//   }
//   conent.innerHTML = carton;
// }
// function updata(index) {
//   resulte = index;
//   bubling.classList.add("d-block");
//   bubling.classList.remove("d-none");
//   userName.value = phone[index].pName;
//   userEmail.value = phone[index].pEmail;
//   userPhone.value = phone[index].pPhone;
//   userAddress.value = phone[index].pAddress;
//   Favorite.checked = phone[index].pFavorite;
//   Emergency.checked = phone[index].pEmergency;
//   btnUpdeta.classList.remove("d-none");
//   btnSave.classList.add("d-none");
// }
// function updetephone() {
//   phone[resulte].pName = userName.value;
//   phone[resulte].pEmail = userEmail.value;
//   phone[resulte].pPhone = userPhone.value;
//   phone[resulte].pAddress = userAddress.value;
//   phone[resulte].pEmergency = Emergency.checked;
//   phone[resulte].pFavorite = Favorite.checked;
//   localStorage.setItem("phones", JSON.stringify(phone));
//   displayphone();
//   removevalueInput();
//   btnUpdeta.classList.add("d-none");
//   btnSave.classList.remove("d-none");
//   bopab();
// }

// function toggleFavorite(index) {
//   phone[index].pFavorite = !phone[index].pFavorite;

//   localStorage.setItem("phones", JSON.stringify(phone));

//   displayphone();
//   updateFavoriteCount();
//   cartondesinFavorites(index);
// }
// function toggleEmergency(index) {
//   phone[index].pEmergency = !phone[index].pEmergency;

//   localStorage.setItem("phones", JSON.stringify(phone));

//   displayphone();

//   updateEmergencyCount();
//   cartondesinEmergency(index);
// }
// function totale() {
//   var cartn = "";
//   if (phone.length > 0) {
//     cartn += `         <div class="bg-white border border-secondary-subtle rounded-4 ">
//                             <div class="d-flex justify-content-start align-items-center  gap-3 px-4 py-2">
//                                 <span
//                                     class="d-inline-flex justify-content-center align-items-center h-55p w-55p shadow-lg bg-blue-light rounded-4 text-white"><i
//                                         class="fa-solid fa-users"></i></span>
//                                 <div>
//                                     <p class="text-secondary m-0 ">Total</p>
//                                     <b class="fs-4">${phone.length}</b>
//                                 </div>
//                             </div>
//                         </div>`;
//   }
//   document.getElementById("totle").innerHTML = cartn;
// }
// totale();
// function updateFavoriteCount() {
//   var count = 0;
//   for (var i = 0; i < phone.length; i++) {
//     if (phone[i].pFavorite) {
//       count++;
//     }
//   }

//   var carton = `
//     <div class="bg-white border border-secondary-subtle rounded-4 ">
//       <div class="d-flex justify-content-start align-items-center gap-3 px-4 py-2">
//         <span class="d-inline-flex justify-content-center align-items-center h-55p w-55p shadow-lg bg-orange bg-gradient rounded-4 text-white">
//           <i class="fa-solid fa-star"></i>
//         </span>
//         <div>
//           <p class="text-secondary m-0">Favorites</p>
//           <b class="fs-4">${count}</b>
//         </div>
//       </div>
//     </div>
//   `;
//   document.getElementById("fpluse").innerHTML = carton;
// }
// function updateEmergencyCount() {
//   var count = 0;
//   for (var i = 0; i < phone.length; i++) {
//     if (phone[i].pEmergency) {
//       count++;
//     }
//   }

//   var carton = `
//     <div class="bg-white border border-secondary-subtle rounded-4 ">
//                             <div class="d-flex justify-content-start align-items-center  gap-3 px-4 py-2">
//                                 <span
//                                     class="d-inline-flex justify-content-center align-items-center h-55p w-55p shadow-lg bg-danger rounded-4 text-white"><i
//                                         class="fa-solid fa-heart-pulse"></i></span>
//                                 <div>
//                                     <p class="text-secondary m-0 ">Emergency</p>
//                                     <b class="fs-4">${count}</b>
//                                 </div>
//                             </div>
//                         </div>
//   `;

//   document.getElementById("epluse").innerHTML = carton;
// }

// window.addEventListener("load", updateFavoriteCount);
// window.addEventListener("load", updateEmergencyCount);

// function cartondesinFavorites(i) {
//   var carton = "";
//   for (var i = 0; i < phone.length; i++) {
//     if (phone[i].pFavorite) {
//       carton += `
//         <div class="d-flex justify-content-start align-items-center gap-3 my-2 mx-1">
//           <div class="w-55p h-55p bg-danger rounded-3 position-relative shadow imges">
//             <img src="${phone[i].pImg}" class="rounded-3" height="100%" width="100%" alt="this is phone"/>
//           </div>
//           <div>
//             <b>${phone[i].pName}</b>
//             <div class="d-flex justify-content-start align-items-center gap-2">
//               <span class="p-2 bg-primary bg-opacity-25 text-primary rounded-2 fa-2">
//                 <i class="fa-solid fa-phone"></i>
//               </span>
//               <p class="m-0 text-secondary">${phone[i].pPhone}</p>
//             </div>
//           </div>
//         </div>
//       `;
//     }

//     desinFavorites.innerHTML = carton;
//   }
// }
// function cartondesinEmergency(i) {
//   var carton = "";
//   for (var i = 0; i < phone.length; i++) {
//     if (phone[i].pEmergency) {
//       carton += `
//         <div class="d-flex justify-content-start align-items-center gap-3 my-2 mx-1">
//           <div class="w-55p h-55p bg-danger rounded-3 position-relative shadow imges">
//             <img src="${phone[i].pImg}" class="rounded-3" height="100%" width="100%" alt="this is phone"/>
//           </div>
//           <div>
//             <b>${phone[i].pName}</b>
//             <div class="d-flex justify-content-start align-items-center gap-2">
//               <span class="p-2 bg-primary bg-opacity-25 text-primary rounded-2 fa-2">
//                 <i class="fa-solid fa-phone"></i>
//               </span>
//               <p class="m-0 text-secondary">${phone[i].pPhone}</p>
//             </div>
//           </div>
//         </div>
//       `;
//     }

//     desingEmergency.innerHTML = carton;
//   }
// }

// function cardphone(index) {
//   var fovoret = phone[index].pFavorite
//     ? `<i class="fa-solid fa-star text-warning"></i>`
//     : `<i class="fa-regular fa-star"></i>`;

//   var rmaptey = phone[index].pEmergency
//     ? `<i class="fa-solid fa-heart-pulse text-danger "></i>`
//     : `<i class="fa-regular fa-heart "></i>`;
//   return `
//       <div class="col-md-6 p-3">
//                                     <div class="bg-white rounded-4 p-3">
//                                         <div class="d-flex justify-content-start align-items-center gap-3 my-2 mx-1">
//                                             <div class="w-55p h-55p bg-danger rounded-3 position-relative shadow imges">
//                                             <img src="${phone[index].pImg}" class=" rounded-3" height="100%" width=100% alt="this is phone"/>
//                                             </div>
//                                             <div class="">
//                                                 <b>${phone[index].pName}</b>
//                                                 <div class="d-flex justify-content-start align-items-center gap-2 ">
//                                                     <span
//                                                         class="p-2 bg-primary bg-opacity-25 text-primary rounded-2 fa-2"><i
//                                                             class="fa-solid fa-phone"></i></span>
//                                                     <p class="m-0 text-secondary">${phone[index].pPhone}</p>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                         <div class="d-flex justify-content-start align-items-center gap-2 my-2 mx-1">
//                                             <span
//                                                 class="d-inline-flex justify-content-center h-30p w-30p rounded-2 align-items-center bg-primary bg-opacity-25"><i
//                                                     class="fa-solid fa-envelope text-blue"></i></span>
//                                             <p class="m-0">${phone[index].pEmail}</p>
//                                         </div>
//                                         <div class="d-flex justify-content-start align-items-center gap-2 my-2 mx-1">
//                                             <span
//                                                 class="bg-green d-inline-flex justify-content-center align-items-center h-30p w-30p rounded-3 text-green "><i
//                                                     class="fa-solid fa-location-dot"></i></span>
//                                             <p class="m-0">${phone[index].pAddress}</p>
//                                         </div>
//                                         <div>
//                                             <b
//                                                 class="bg-primary bg-opacity-10 p-2 rounded-1 text-primary my-2 d-inline-block mx-1">${phone[index].pgrop}</b>
//                                         </div>
//                                         <div
//                                             class="d-flex justify-content-between align-items-center border-top border-secondary border-opacity-25 bg-light py-2 bg-opacity-10">
//                                             <div class="tel">
//                                                 <a title="Call" href="tel:01017374823"
//                                                     class="d-inline-flex justify-content-center align-items-center w-30p bg-primary bg-opacity-10 h-30p rounded-2 text-green me-2  cursor"><i
//                                                         class="fa-solid fa-phone"></i></a>
//                                                 <span
//                                                     class="d-inline-flex justify-content-center align-items-center w-30p bg-primary bg-opacity-10 text-blue h-30p rounded-2   cursor"><i
//                                                         class="fa-solid fa-envelope"></i></span>
//                                             </div>
//                                             <div
//                                                 class="delete w-50 d-flex justify-content-between align-items-center text-secondary">
//                                                 <span
//                                                     class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p click-star rounded-1" onclick="toggleFavorite(${index})">${fovoret}</span>
//                                                 <span
//                                                     class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p click-heart rounded-1" onclick="toggleEmergency(${index})">${rmaptey}</span>
//                                                 <span
//                                                     class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p rounded-1" onclick="updata(${index})"><i
//                                                         class="fa-solid fa-pen"></i></span>
//                                                 <span
//                                                     class="cursor d-inline-flex justify-content-center align-items-center w-30p h-30p rounded-1" onclick="delet(${index})"><i
//                                                         class="fa-solid fa-trash"></i></span>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
// `;
// }

// function vaildphoneName() {
//   var name = userName.value.trim();
//   var regex = /^[A-Za-z]+(?:\s+[A-Za-z]+)+$/;
//   if (regex.test(name)) {
//     userName.classList.add("is-valid");
//     userName.classList.remove("is-invalid");
//     document.getElementById("pnamePhone").classList.remove("d-block");
//     document.getElementById("pnamePhone").classList.add("d-none");
//     return true;
//   } else {
//     userName.classList.add("is-invalid");
//     userName.classList.remove("is-valid");
//     document.getElementById("pnamePhone").classList.add("d-block");
//     document.getElementById("pnamePhone").classList.remove("d-none");
//     return false;
//   }
// }

// function vaildphoneNumber() {
//   var num = userPhone.value.trim();
//   var regex = /^(?:002)?(010|011|012|015)\d{8}$/;
//   if (regex.test(num)) {
//     userPhone.classList.add("is-valid");
//     userPhone.classList.remove("is-invalid");
//     document.getElementById("pNumberPhone").classList.add("d-none");
//     document.getElementById("pNumberPhone").classList.remove("d-block");
//     return true;
//   } else {
//     userPhone.classList.add("is-invalid");
//     userPhone.classList.remove("is-valid");
//     document.getElementById("pNumberPhone").classList.remove("d-none");
//     document.getElementById("pNumberPhone").classList.add("d-block");
//     return false;
//   }
// }
// function vaildphoneEmail() {
//   var num = userEmail.value.trim();
//   var regex = /\w.\w\d@(google.com)|(gmail.com)/;

//   if (regex.test(num)) {
//     userEmail.classList.add("is-valid");
//     userEmail.classList.remove("is-invalid");
//     document.getElementById("pEmailPhone").classList.add("d-none");
//     document.getElementById("pEmailPhone").classList.remove("d-block");
//     return true;
//   } else {
//     userEmail.classList.add("is-invalid");
//     userEmail.classList.remove("is-valid");
//     document.getElementById("pEmailPhone").classList.remove("d-none");
//     document.getElementById("pEmailPhone").classList.add("d-block");
//     return false;
//   }
// }
// function vaildphoneAddress() {
//   var addres = userAddress.value.trim();
//   var regex = /^[A-Za-z][a-z]+\s[a-z]+$/;

//   if (regex.test(addres)) {
//     userAddress.classList.add("is-valid");
//     userAddress.classList.remove("is-invalid");
//     document.getElementById("pAddressPhone").classList.add("d-none");
//     document.getElementById("pAddressPhone").classList.remove("d-block");
//     return true;
//   } else {
//     userEmail.classList.add("is-invalid");
//     userEmail.classList.remove("is-valid");
//     document.getElementById("pAddressPhone").classList.remove("d-none");
//     document.getElementById("pAddressPhone").classList.add("d-block");
//     return false;
//   }
// }
