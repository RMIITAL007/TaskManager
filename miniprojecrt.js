        let tasks = [];

        function hideAllSections() {
            document.getElementById('addTaskSection').classList.remove('active');
            document.getElementById('viewTaskSection').classList.remove('active');
            document.getElementById('deleteTaskSection').classList.remove('active');
        }
        function handleChoice(choice) { 
            hideAllSections();
            if(choice === '' || choice < 1 || choice > 4) {
                alert('Please enter a valid choice (1-4)');
                return;
            }
            
            if(choice === 1) {
                document.getElementById('addTaskSection').classList.add('active');
                document.getElementById('taskDescription').focus();
            }
            else if(choice === 2) {
                displayViewTasks();
                document.getElementById('viewTaskSection').classList.add('active');
            }
            else if(choice === 3) {
                displayDeleteTasks();
                document.getElementById('deleteTaskSection').classList.add('active');
            }
            else if(choice === 4) {
                alert('Thank you for using Task Manager!');
                document.getElementById('choiceInput').value = '';
                hideAllSections();
            }
        }

        function handleChoice1() {
            const choice = document.getElementById('choiceInput').value;
            
            hideAllSections();
            
            if(choice === '' || choice < 1 || choice > 4) {
                alert('Please enter a valid choice (1-4)');
                return;
            }
            
            if(choice === '1') {
                document.getElementById('addTaskSection').classList.add('active');
                document.getElementById('taskDescription').focus();
            }
            else if(choice === '2') {
                displayViewTasks();
                document.getElementById('viewTaskSection').classList.add('active');
            }
            else if(choice === '3') {
                displayDeleteTasks();
                document.getElementById('deleteTaskSection').classList.add('active');
            }
            else if(choice === '4') {
                alert('Thank you for using Task Manager!');
                document.getElementById('choiceInput').value = '';
                hideAllSections();
            }
        }

        function addTask() {
            const description = document.getElementById('taskDescription').value;
            const role = document.getElementById('taskRole').value;
            
            if(description.trim() === '') {
                alert('Please enter a task description');
                return;
            }
            
            tasks.push({
                description: description,
                role: role || 'No role'
            });
            
            alert('✓ Task added successfully!');
            document.getElementById('taskDescription').value = '';
            document.getElementById('taskRole').value = '';
            document.getElementById('choiceInput').value = '';
            hideAllSections();
        }

        function displayViewTasks() {
            const taskList = document.getElementById('taskList');
            const noTasksView = document.getElementById('noTasksView');
            
            taskList.innerHTML = '';
            
            if(tasks.length === 0) {
                noTasksView.style.display = 'block';
                return;
            }
            
            noTasksView.style.display = 'none';
            
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.className = 'task-item';
                li.innerHTML = `
                    <div class="task-content">
                        <div class="task-description">${index + 1}. ${task.description}</div>
                        <div class="task-role">Role: ${task.role}</div>
                    </div>
                `;
                taskList.appendChild(li);
            });
        }

        function displayDeleteTasks() {
            const deleteList = document.getElementById('deleteList');
            const noTasksDelete = document.getElementById('noTasksDelete');
            
            deleteList.innerHTML = '';
            
            if(tasks.length === 0) {
                noTasksDelete.style.display = 'block';
                return;
            }
            
            noTasksDelete.style.display = 'none';
            
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.className = 'task-item';
                li.innerHTML = `
                    <div class="task-content">
                        <div class="task-description">${index + 1}. ${task.description}</div>
                        <div class="task-role">Role: ${task.role}</div>
                    </div>
                    <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
                `;
                deleteList.appendChild(li);
            });
        }

        function deleteTask(index) {
            if(confirm('Delete task: "' + tasks[index].description + '"?')) {
                tasks.splice(index, 1);
                alert('✓ Task deleted successfully!');
                displayDeleteTasks();
            }
        }