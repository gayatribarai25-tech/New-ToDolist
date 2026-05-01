
let heading = document.createElement("h1");
heading.innerText ="Todolist";
heading.style.margin = "5px";
heading.style.fontSize = "40px";
document.body.append(heading);

let para = document.createElement("p");
para.innerHTML="Each day I will accomplish one thing on my todo <br> list."
para.style.fontSize ="20px";
document.body.append(para);


let heading1 = document.createElement("h2");
heading1.innerText="Read a Book"
heading1.style.fontSize ="25px";
heading1.style.margin ="10px 0px";
heading1.style.textAlign="left";
document.body.append(heading1);

let second = document.createElement("p");
second.innerText="i don't think that the human race will survive the next thousand years,unless we spread into space. There are too many accidents that can befall life on a single planet. but i'm an optimist..."
second.style.textAlign="left";
second.style.fontSize ="20px"
document.body.append(second);

let btn = document.createElement("button");
btn.innerText="Start";
 btn.style.fontSize="20px";
 btn.style.padding= "5px 25px";
 btn.style.margin = "10px";
 btn.style.backgroundColor= "rgb(255, 192, 19)";
document.body.append(btn);

let intro = document.createElement("p");
intro.innerText = `A to-do list is a simple list of tasks you want to complete.
It helps you remember your daily work easily.
You can organize your time better by using it.
It makes your work more clear and manageable.
Completing tasks from the list makes you feel good.`;

intro.id = "intro";
intro.style.fontSize = "20px" 
intro.style.display = "none";
document.body.append(intro);

let link = document.createElement("a");
link.innerHTML = "Don't skip introduction";
link.href = "#intro"; 
link.style.display="block";
document.body.append(link);

link.onclick = function() {
  intro.style.display="block";
}

btn.onclick = function () {
  heading.style.display = "none";
  para.style.display = "none";
  heading1.style.display = "none";
  second.style.display = "none";
  link.style.display = "none";
  intro.style.display = "none";

  let newText = document.createElement("h2");
  newText.innerText = "Task Started ✅";
  document.body.append(newText);
  btn.disabled = true;
};