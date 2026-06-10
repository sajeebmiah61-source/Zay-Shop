var myFriends = ["jamil", "kamil", "rahim", "korim", "reja"];

console.log(myFriends);

myFriends.push(10);
console.log(myFriends);

myFriends.pop();
console.log(myFriends);

myFriends.unshift("sajeeb");
console.log(myFriends);

myFriends.shift();
console.log(myFriends);

myFriends.splice(1,2);
console.log(myFriends);


//hero img animation

 function showPage(pageId) {

            let pages = document.querySelectorAll('.page');

            pages.forEach(function (page) {
                page.style.display = 'none';
            });

            document.getElementById(pageId).style.display = 'block';
        }


        //hero animation

        const perfume = document.getElementById("perfume");

        document.addEventListener("mousemove", (e) => {

            let x = (window.innerWidth / 5 - e.pageX) / 30;
            let y = (window.innerHeight / 5 - e.pageY) / 20;

            perfume.style.transform = `
        rotateY(${-x}deg)
        rotateX(${y}deg)
        scale(1.05)
    `;
        });

        document.addEventListener("mouseleave", () => {

            perfume.style.transform = `
        rotateY(0deg)
        rotateX(0deg)
        scale(1)
    `;
        });
        //section smooth animation 

      const sections = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove(
          "opacity-0",
          "translate-y-20"
        );

        entry.target.classList.add(
          "opacity-100",
          "translate-y-0"
        );
      }
    });
  },
  {
    threshold: 0.2,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});