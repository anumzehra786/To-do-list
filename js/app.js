$(document).ready(function () {

    $('#add').click(function () {

        var task = $('#task').val();
        if (task == "") return;

        var list = document.getElementsByClassName('todo-list')[0];

        list.innerHTML +=
            '<li class="todo-item">' +
                '<div class="empty"><i class="fa-solid fa-check d-none"></i></div>' +
                '<p>' + task + '</p>' +
                '<div class="d-flex gap-1">' +
                    '<i class="fa-solid fa-trash  delete"></i>' +
                    '<i class="fa-solid fa-pen-to-square edit "></i>' +
                '</div>' +
            '</li>';

        $('#task').val('');
         saveTasks();
    });

    $(document).on('click', '.empty, .check', function () {
        $(this).toggleClass('empty check');
    $(this).children('i').toggleClass('d-none');
 saveTasks();
    });

 $(document).on('click', '.delete', function () {
    this.parentNode.parentNode.remove();
     saveTasks();
});
    $(document).on('click', '.edit', function () {
        var currentText = $(this).parent().siblings('p').text();
        var newText = prompt("Edit your task:", currentText);
        if (newText !== null) {
            $(this).parent().siblings('p').text(newText);
        }
         saveTasks();
    });
        function saveTasks() {
        var items = document.getElementsByClassName('todo-item');
        var data = "";

        for (var i = 0; i < items.length; i++) {
            data += items[i].children[1].innerText + "||";
        }

        localStorage.setItem("tasks", data);
    }
});
