document.getElementById('add-proposition').addEventListener('click', function (event) {
    event.preventDefault();
    // Logique pour ajouter une proposition

    const div = document.createElement('div');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'proposition_correct';

    const input = document.createElement('input');
    input.type = 'text';
    input.name = 'proposition_text';

    div.appendChild(checkbox);
    div.appendChild(input);

    document.getElementById('propositions').appendChild(div);
});

document.getElementById('form-question').addEventListener('submit', function (event) {
    event.preventDefault(); 

    const questiondata = new FormData(event.currentTarget);
    const question = {
        proprietaire: questiondata.get("owner_name"),
        examen: questiondata.get("exam_name"),
        enonce: questiondata.get("question"),
        duree: parseInt(questiondata.get("duration")),
        points: parseInt(questiondata.get("score"))
    };

    const propositions = [];
    document.querySelectorAll('#propositions>div').forEach(div => {
        const proposition = {
            text: div.querySelector('input[name="proposition_text"]').value,
            correct: div.querySelector('input[name="proposition_correct"]').checked
        };
        propositions.push(proposition);
    });

    const exams = JSON.parse(localStorage.getItem(question.proprietaire)) || [];

    const exam = exams.find(e => e.nom === question.examen);

    if (!exam) {
        alert("L'examen n'existe pas.");
        return;
    }

    question.propositions = propositions;
    const questions = exam.questions || [];
    questions.push(question);
    exam.questions = questions;

    localStorage.setItem(question.proprietaire, JSON.stringify(exams));
    alert("La question a été ajoutée avec succès.");
    document.getElementById('propositions').innerHTML = '';
});
