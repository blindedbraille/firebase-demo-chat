  
  // Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { 
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    onValue,
    onChildAdded,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD2-XwFnvk8vXE0T1yCBTW9BVxZdtyFOmo",
  authDomain: "humber-demo-c93c0.firebaseapp.com",
  projectId: "humber-demo-c93c0",
  storageBucket: "humber-demo-c93c0.firebasestorage.app",
  messagingSenderId: "937130588245",
  appId: "1:937130588245:web:ea10e3c5014e71bc3ffcdc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const database = getDatabase();

const messages = ref(database, "/messages");

onValue(
    messages,
    (snapshot) => {

        let ul = document.getElementById("messages");
        ul.replaceChildren();

        snapshot.forEach((childSnapshot) => {

            const key = childSnapshot.key;
            const data = childSnapshot.val();

            let li = document.createElement("li");
            let text = document.createTextNode(
                data.message + " ~ " + data.name
            );

            li.appendChild(text);
            ul.appendChild(li);

        });

    }
);

const add = document.getElementById("add");

add.addEventListener("click", function(){

    let name = document.getElementById("name");
    let message = document.getElementById("message");

    let newMessage = push(messages);

    set(
        newMessage,
        {
            name: name.value,
            message: message.value,
            date: serverTimestamp()
        }
    )

});