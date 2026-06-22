let medications =
JSON.parse(localStorage.getItem("medications"))
|| [];

window.onload = function(){

    render();

    const theme =
    localStorage.getItem("theme");

    if(theme === "dark"){

        document.body.classList.add("dark");

        document.getElementById(
        "themeBtn"
        ).innerText =
        "☀️ Light Mode";
    }
};

function save(){

    localStorage.setItem(
    "medications",
    JSON.stringify(medications)
    );

    render();
}

function addMedication(){

    const name =
    document.getElementById("name").value;

    const dose =
    document.getElementById("dose").value;

    const time =
    document.getElementById("time").value;

    if(!name || !dose || !time){

        alert("Fill all fields");
        return;
    }

    medications.push({

        id:Date.now(),
        name:name,
        dose:dose,
        time:time,
        status:"Pending"

    });

    document.getElementById("name").value="";
    document.getElementById("dose").value="";
    document.getElementById("time").value="";

    save();
}

function markTaken(id){

    medications.forEach(m=>{

        if(m.id===id){
            m.status="Taken";
        }

    });

    save();
}

function markMissed(id){

    medications.forEach(m=>{

        if(m.id===id){
            m.status="Missed";
        }

    });

    save();
}

function deleteMedication(id){

    medications =
    medications.filter(
    m=>m.id!==id
    );

    save();
}

function render(){

    const list =
    document.getElementById(
    "medicationList"
    );

    list.innerHTML="";

    medications.forEach(m=>{

        list.innerHTML += `

        <div class="med-card">

        <h3>💊 ${m.name}</h3>

        <p>Dose: ${m.dose}</p>

        <p>Time: ${m.time}</p>

        <p>Status: ${m.status}</p>

        <button
        class="btn green"
        onclick="markTaken(${m.id})">
        Taken
        </button>

        <button
        class="btn red"
        onclick="markMissed(${m.id})">
        Missed
        </button>

        <button
        class="btn gray"
        onclick="deleteMedication(${m.id})">
        Delete
        </button>

        </div>

        `;
    });

    updateAdherence();
}

function updateAdherence(){

    const total =
    medications.length;

    const taken =
    medications.filter(
    m=>m.status==="Taken"
    ).length;

    let percentage = 0;

    if(total>0){

        percentage =
        Math.round(
        (taken/total)*100
        );
    }

    document.getElementById(
    "adherence"
    ).innerText =
    `Adherence: ${percentage}%`;
}

function generateInsights(){

    const total =
    medications.length;

    const taken =
    medications.filter(
    m=>m.status==="Taken"
    ).length;

    const missed =
    medications.filter(
    m=>m.status==="Missed"
    ).length;

    let message = "";

    if(total===0){

        message =
        "No medication data available.";
    }

    else if(taken===total){

        message =
        "Excellent! You have taken all medications.";
    }

    else if(missed>0){

        message =
        `You missed ${missed} medication(s). Try enabling reminders.`;
    }

    else{

        message =
        "Keep tracking your medications regularly.";
    }

    document.getElementById(
    "insights"
    ).innerText =
    message;
}

function toggleTheme(){

    document.body.classList.toggle(
    "dark"
    );

    const btn =
    document.getElementById(
    "themeBtn"
    );

    if(
    document.body.classList.contains(
    "dark"
    )
    ){

        localStorage.setItem(
        "theme",
        "dark"
        );

        btn.innerText =
        "☀️ Light Mode";
    }

    else{

        localStorage.setItem(
        "theme",
        "light"
        );

        btn.innerText =
        "🌙 Dark Mode";
    }
}