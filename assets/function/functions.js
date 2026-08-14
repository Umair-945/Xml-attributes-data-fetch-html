
let xml = new XMLHttpRequest;



xml.open("GET", "assets/data/data.xml", "true");
xml.send("");

let table = document.getElementById("table");

xml.onload = function () {

    let data = xml.responseXML;
    let aptechdata = data.querySelector("Aptech");
    let studentdata = aptechdata.getElementsByTagName("student");
    console.log(studentdata.length);
    for (let i = 0; i < studentdata.length; i++) {

        let ids = studentdata[i].getAttribute("id");
        let names = studentdata[i].getAttribute("name");
        let genders = studentdata[i].getAttribute("gender");
        let ages = studentdata[i].getAttribute("age");
        table.innerHTML +=

            `
<tr>
<td>${ids}</td>
<td>${names}</td>
<td>${genders}</td>
<td>${ages}</td>

</tr>
`

    }

}