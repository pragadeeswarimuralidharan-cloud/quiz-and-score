function checkQuiz(){

    let score=0;

    if(document.getElementById("q1c").checked)
        score++;

    if(document.getElementById("q2b").checked)
        score++;

    if(document.getElementById("q3b").checked)
        score++;

    localStorage.setItem("score",score);

    window.location.href="score.html";
}