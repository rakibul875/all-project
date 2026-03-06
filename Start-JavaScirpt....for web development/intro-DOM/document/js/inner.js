// create a new section
let newChild = document.createElement("section")
get.append(newChild)

// create ul
let ul = document.createElement("ul")
newChild.append(ul)

// add li items
ul.innerHTML = `
<li>Hello world</li>
<li>Hello world</li>
<li>Hello world</li>
`

// select all sections with class "all"
let sections = document.querySelectorAll(".all")

for (let sec of sections) {
    sec.classList.add("color")
}