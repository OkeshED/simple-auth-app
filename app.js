import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
    getFirestore,
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAaBjFJY8GeoiENj0KCaGBEN-mrxZrv30Y",
    authDomain: "simple-auth-app-8f244.firebaseapp.com",
    projectId: "simple-auth-app-8f244",
    storageBucket: "simple-auth-app-8f244.firebasestorage.app",
    messagingSenderId: "998290088681",
    appId: "1:998290088681:web:984f742a8bb37857804678",
    measurementId: "G-01W0DC3RH2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log("Firebase + Firestore initialized successfully!");


// SIGN UP
window.signup = async function () {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        const user = userCredential.user;

        // Save user details in Firestore
        await setDoc(doc(db, "users", user.uid), {
            name: name,
            email: email,
            createdAt: new Date().toISOString()
        });

        document.getElementById("message").innerText =
            "✅ Account created and saved to Firestore!";

    }
    catch (error) {

        document.getElementById("message").innerText =
            "❌ " + error.message;
    }
};


// LOGIN
window.login = async function () {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        document.getElementById("message").innerText =
            "✅ Login successful!";

    }
    catch (error) {

        document.getElementById("message").innerText =
            "❌ " + error.message;
    }
};


// LOGOUT
window.logout = async function () {

    await signOut(auth);

    document.getElementById("message").innerText =
        "👋 Logged out successfully.";
};


// AUTH STATE LISTENER
onAuthStateChanged(auth, async (user) => {

    if (user) {

        document.getElementById("home").style.display = "block";

        try {

            const userDoc =
                await getDoc(doc(db, "users", user.uid));

            if (userDoc.exists()) {

                const data = userDoc.data();

                document.getElementById("welcome").innerText =
                    "Hello " + data.name;

            } else {

                document.getElementById("welcome").innerText =
                    "Hello " + user.email;
            }

        }
        catch (error) {

            console.error(error);
        }

    }
    else {

        document.getElementById("home").style.display = "none";
    }
});
