// =======================================================
// LÓGICA DEL LOGIN (para index.html)
// =======================================================
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', function(event) {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (email === 'usuario@app.com' && password === '12345') {
            window.location.href = 'menu.html';
        } else if (email === 'admin@app.com' && password === 'admin123') {
            window.location.href = 'admin.html';
        } else {
            alert('Credenciales incorrectas. Inténtalo de nuevo.');
        }
    });
}


// =======================================================
// LÓGICA DE LA TRIVIA (para trivia.html)
// =======================================================
if (document.getElementById('quiz-screen')) {
    // Define las preguntas de la trivia (NUEVAS PREGUNTAS AGREGADAS)
    const questions = [
        {
            question: "¿Qué es lo primero que debes hacer al sentir un sismo fuerte?",
            options: ["Correr afuera", "Buscar un lugar seguro y agacharte, cubrirte y agarrarte de algo", "Quedarte parado en el lugar"],
            answer: "Buscar un lugar seguro y agacharte, cubrirte y agarrarte de algo"
        },
        {
            question: "¿Pueden los sismos ser predichos por los científicos con exactitud?",
            options: ["Sí, con el equipo adecuado", "No, no se pueden predecir", "Solo unos días antes de que ocurran"],
            answer: "No, no se pueden predecir"
        },
        {
            question: "¿Cuál es el propósito de una mochila de emergencia o 'kit de 72 horas'?",
            options: ["Llevar juguetes y comida para un viaje corto", "Contener los elementos esenciales para sobrevivir los primeros 72 horas después de un desastre", "Guardar objetos de valor en caso de un robo"],
            answer: "Contener los elementos esenciales para sobrevivir los primeros 72 horas después de un desastre"
        },
        {
            question: "En una inundación, ¿es seguro conducir a través del agua estancada?",
            options: ["Sí, si el agua parece poco profunda", "No, nunca. El agua puede esconder peligros y arrastrar el vehículo", "Solo si conoces bien la calle"],
            answer: "No, nunca. El agua puede esconder peligros y arrastrar el vehículo"
        },
        {
            question: "Si ves un deslizamiento de tierra, ¿qué debes hacer inmediatamente?",
            options: ["Tomar fotos y videos del evento", "Gritar para alertar a la gente y llamar a las autoridades", "Esperar a que termine para caminar sobre el área"],
            answer: "Gritar para alertar a la gente y llamar a las autoridades"
        },
        {
            question: "¿Qué es lo más importante en un botiquín de primeros auxilios?",
            options: ["Medicinas para el dolor y vendas", "Un teléfono y cargador", "Un mapa del área"],
            answer: "Medicinas para el dolor y vendas"
        },
        {
            question: "¿Qué debe incluir tu plan familiar de emergencia?",
            options: ["Solo una lista de teléfonos de emergencia", "Un punto de encuentro, rutas de evacuación y roles para cada miembro de la familia", "Una lista de los alimentos que vas a empacar"],
            answer: "Un punto de encuentro, rutas de evacuación y roles para cada miembro de la familia"
        },
        {
            question: "Durante un huracán, ¿dónde es el lugar más seguro para refugiarse si no puedes evacuar?",
            options: ["En un sótano o en el interior de un cuarto sin ventanas", "Debajo de un árbol grande para protegerte", "Cerca de las ventanas para ver lo que pasa afuera"],
            answer: "En un sótano o en el interior de un cuarto sin ventanas"
        },
        {
            question: "¿Qué tipo de alimentos es recomendable tener en un kit de emergencia?",
            options: ["Alimentos perecederos como leche y huevos", "Alimentos no perecederos como latas, barras energéticas y agua embotellada", "Comida congelada"],
            answer: "Alimentos no perecederos como latas, barras energéticas y agua embotellada"
        },
        {
            question: "Si estás atrapado en un edificio durante un incendio, ¿qué debes hacer?",
            options: ["Usar el ascensor para salir rápidamente", "Abrir todas las ventanas para que el humo se vaya", "Mantenerte cerca del piso, cubrir tu boca y nariz, y buscar una salida segura"],
            answer: "Mantenerte cerca del piso, cubrir tu boca y nariz, y buscar una salida segura"
        },
        {
            question: "En caso de un tsunami, ¿qué debes hacer si vives cerca de la costa?",
            options: ["Ir a la playa para ver las olas", "Subir a un lugar alto y lejos de la costa lo más rápido posible", "Quedarte en tu casa y esperar a que pase"],
            answer: "Subir a un lugar alto y lejos de la costa lo más rápido posible"
        },
        {
            question: "¿Cuál es una de las principales señales de que un volcán puede hacer erupción?",
            options: ["Cambios en el clima diario", "Aumento en la actividad sísmica alrededor del volcán y emisión de gases", "La aparición de arcoíris cerca de la cumbre"],
            answer: "Aumento en la actividad sísmica alrededor del volcán y emisión de gases"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const questionEl = document.getElementById('question-text');
    const optionsEl = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const scoreEl = document.getElementById('score');

    function showQuestion() {
        if (currentQuestionIndex >= questions.length) {
            showResults();
            return;
        }

        const q = questions[currentQuestionIndex];
        questionEl.textContent = q.question;
        optionsEl.innerHTML = '';
        
        // Barajar las opciones
        const shuffledOptions = q.options.sort(() => Math.random() - 0.5);

        shuffledOptions.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            optionsEl.appendChild(button);
            button.addEventListener('click', () => checkAnswer(option, q.answer, button));
        });
    }

    function checkAnswer(selectedOption, correctAnswer, button) {
        if (selectedOption === correctAnswer) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('incorrect');
            // Resaltar la respuesta correcta si el usuario se equivoca
            const correctBtn = Array.from(optionsEl.children).find(btn => btn.textContent === correctAnswer);
            if (correctBtn) {
                correctBtn.classList.add('correct');
            }
        }

        Array.from(optionsEl.children).forEach(btn => {
            btn.disabled = true;
        });

        nextBtn.classList.remove('hidden');
    }

    function nextQuestion() {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
            nextBtn.classList.add('hidden');
        } else {
            showResults();
        }
    }

    function showResults() {
        quizScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');
        scoreEl.textContent = `${score} de ${questions.length}`;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    
    // Iniciar la trivia
    window.onload = showQuestion;
}
// =======================================================
// LÓGICA DE LA PÁGINA DE REPORTES (para reportes.html)
// =======================================================
if (document.getElementById('report-form')) {
    const reportForm = document.getElementById('report-form');
    const getLocationBtn = document.getElementById('get-location-btn');
    const locationInput = document.getElementById('location');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // Variables para el mapa y el marcador
    let map = null;
    let marker = null;

    // Función para inicializar el mapa
    function initMap(lat, lon) {
        if (map !== null) {
            map.remove();
        }
        
        map = L.map('map').setView([lat, lon], 15);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        marker = L.marker([lat, lon]).addTo(map)
            .bindPopup('Tu ubicación aproximada').openPopup();

        // Forzar el redibujado del mapa para asegurar que se muestre
        map.invalidateSize();
    }

    // Funcionalidad de Geolocalización y Mapa
    getLocationBtn.addEventListener('click', () => {
        locationInput.value = 'Obteniendo...';
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    locationInput.value = `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`;
                    
                    // Llamar a la función para inicializar y mostrar el mapa
                    initMap(lat, lon);
                },
                (error) => {
                    locationInput.value = 'Ubicación no disponible.';
                    console.error("Error al obtener la ubicación: ", error);
                }
            );
        } else {
            locationInput.value = 'Geolocalización no soportada.';
        }
    });

    // Funcionalidad del Formulario de Reporte y almacenamiento local
    let reports = JSON.parse(localStorage.getItem('reports')) || [];

    reportForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const type = document.getElementById('threat-type').value;
        const description = document.getElementById('description').value;
        const location = document.getElementById('location').value;

        const newReport = {
            id: Date.now(),
            type: type,
            description: description,
            location: location,
            status: 'Pendiente',
            timestamp: new Date().toLocaleString()
        };

        reports.push(newReport);
        localStorage.setItem('reports', JSON.stringify(reports));

        alert('¡Reporte enviado exitosamente!');
        reportForm.reset();
        document.getElementById('location').value = '';
        
        // Opcional: Si quieres reiniciar el mapa después de enviar
        if (map) {
            map.remove();
            map = null;
        }
    });

    // Funcionalidad del Chatbot
    function addMessage(sender, message) {
        const messageDiv = document.createElement('p');
        messageDiv.classList.add(sender + '-message');
        messageDiv.textContent = message;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    sendBtn.addEventListener('click', () => {
        const message = userInput.value.trim();
        if (message) {
            addMessage('user', message);
            userInput.value = '';

            setTimeout(() => {
                let botResponse = 'Gracias por tu mensaje. Para reportar, por favor usa el formulario de arriba.';
                const lowerCaseMessage = message.toLowerCase();

                if (lowerCaseMessage.includes('inundacion') || lowerCaseMessage.includes('inundación')) {
                    botResponse = 'En caso de inundación, ve a un lugar alto, desconecta la electricidad y no camines por aguas profundas.';
                } else if (lowerCaseMessage.includes('deslizamiento')) {
                    botResponse = 'Si ves un deslizamiento, aléjate del área de inmediato y advierte a los demás. No regreses hasta que sea seguro.';
                }

                addMessage('bot', botResponse);
            }, 1000);
        }
    });
}

// =======================================================
// LÓGICA DEL PANEL DE ADMINISTRACIÓN (para admin.html)
// =======================================================
if (document.getElementById('reports-list')) {
    const reportsListEl = document.getElementById('reports-list');
    let reports = JSON.parse(localStorage.getItem('reports')) || [];

    function renderReports() {
        reportsListEl.innerHTML = '';
        if (reports.length === 0) {
            reportsListEl.innerHTML = '<p>No hay reportes nuevos.</p>';
            return;
        }

        reports.forEach(report => {
            const reportCard = document.createElement('div');
            reportCard.classList.add('report-card');
            
            reportCard.innerHTML = `
                <h3>${report.type}</h3>
                <p><strong>Descripción:</strong> ${report.description}</p>
                <p><strong>Ubicación:</strong> ${report.location}</p>
                <p><strong>Fecha:</strong> ${report.timestamp}</p>
                <p><strong>Estado:</strong> <span class="report-status status-pending">${report.status}</span></p>
            `;
            reportsListEl.appendChild(reportCard);
        });
    }

    renderReports();
}