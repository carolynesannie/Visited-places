let places = [];


function Place(name, country, year){
    this.name = name;
    this.country = country;
    this.year = year;
}

const form = document.getElementById("placeForm");
const list = document.getElementById("placesList");

form.addEventListener("submit",function(event){
    event.preventDefault();

    const name = document.getElementById("name").value;
    const country = document.getElementById("country").value;
    const year = document.getElementById("year").value;


    if(name ==="" || year ===""){
        alert("please fill in all fields");
        return;
    }
    
    const place = new Place(name, country, year);
    places.push(place);

    list.innerHTML= "";

    places.forEach(function(p, index){
    const li = document.createElement("li");


    li.textContent = `${p.name} - ${p.country} (${p.year})`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function(){
        places.splice(index, 1);
        li.remove();
    });
    li.appendChild(deleteBtn);
    list.appendChild(li);
    });

    form.reset();
});