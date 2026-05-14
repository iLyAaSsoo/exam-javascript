document.getElementById('exam-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const examdata = new FormData(event.currentTarget);
    const exam = {
        nom: examdata.get("exam_name"),
        duree: examdata.get("exam_duration"),
        description: examdata.get("exam_description"),
        proprietaire: examdata.get("exam_owner"),
    };


    const key = exam.proprietaire;
    
    const list = JSON.parse(localStorage.getItem(key)) || [];

    list.push(exam);

    localStorage.setItem(key, JSON.stringify(list));

    alert('Examen Ajouter avec sucess!')
    this.reset();
})
