    // Manejo de la galería
document.querySelectorAll('.folder-content img').forEach(img => {
    img.addEventListener('click', function() {
        const modal = document.getElementById('mediaModal');
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `<img src="${this.src}" alt="${this.alt}" style="max-width: 100%; height: auto;">`;
        modal.style.display = 'block';
    });
});

// Cerrar modal
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('mediaModal').style.display = 'none';
});

// Manejo de carga de fotos de estudiantes
document.querySelectorAll('.photo-upload').forEach(input => {
    input.addEventListener('change', function(e) {
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            const photoId = this.id.replace('-upload', '-photo');
            
            reader.onload = function(e) {
                document.getElementById(photoId).src = e.target.result;
            };
            
            reader.readAsDataURL(this.files[0]);
        }
    });
});

// Generar lista completa de estudiantes
function generateStudentsList() {
    const studentsGrid = document.getElementById('studentsGrid');
    const totalStudents = 30;
    const names = [
        'Juan Pérez', 'María González', 'Carlos Rodríguez', 'Ana Martínez', 'Luis García',
        'Laura López', 'Diego Sánchez', 'Paula Romero', 'Miguel Torres', 'Sofía Castro',
        'Fernando Ruiz', 'Valentina Díaz', 'Andrés Morales', 'Camila Vargas', 'Ricardo Flores',
        'Isabella Silva', 'Javier Medina', 'Carolina Ortiz', 'Gabriel Ramos', 'Victoria Herrera',
        'Alejandro Cruz', 'Daniela Paz', 'Manuel Rojas', 'Lucía Mendoza', 'Eduardo Navarro',
        'Mariana Quiroz', 'Roberto Vega', 'Natalia Luna', 'Francisco Mora', 'Elena Paredes'
    ];

    studentsGrid.innerHTML = ''; // Limpiar el contenedor

    for (let i = 0; i < totalStudents; i++) {
        const studentCard = document.createElement('div');
        studentCard.className = 'student-card';
        studentCard.innerHTML = `
            <div class="student-photo">
                <img src="assets/students/default-avatar.jpg" alt="Foto de Alumno" id="student${i + 1}-photo">
                <input type="file" id="student${i + 1}-upload" accept="image/*" class="photo-upload">
                <label for="student${i + 1}-upload" class="upload-label">
                    <i class="fas fa-camera"></i>
                </label>
            </div>
            <h3>${names[i]}</h3>
            <p>Matrícula: 2024-${String(i + 1).padStart(3, '0')}</p>
        `;
        studentsGrid.appendChild(studentCard);
    }
}

// Llamar a la función cuando se carga la página
document.addEventListener('DOMContentLoaded', generateStudentsList);

class Chat {
    constructor() {
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.chatMessages = document.getElementById('chatMessages');
        this.emojiBtn = document.getElementById('emojiBtn');
        this.imageBtn = document.getElementById('imageBtn');
        this.fileBtn = document.getElementById('fileBtn');
        this.emojiPicker = document.getElementById('emojiPicker');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.onlineCount = document.getElementById('onlineCount');
        
        this.currentUser = {
            id: 'user_' + Math.random().toString(36).substr(2, 9),
            name: 'Usuario ' + Math.floor(Math.random() * 1000)
        };

        this.setupEventListeners();
        this.initializeEmojis();
        this.simulateOnlineUsers();
    }

    setupEventListeners() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        this.messageInput.addEventListener('input', () => this.handleTyping());
        
        this.emojiBtn.addEventListener('click', () => {
            this.emojiPicker.classList.toggle('active');
        });

        this.imageBtn.addEventListener('click', () => this.handleImageUpload());
        this.fileBtn.addEventListener('click', () => this.handleFileUpload());

        document.addEventListener('click', (e) => {
            if (!this.emojiBtn.contains(e.target) && !this.emojiPicker.contains(e.target)) {
                this.emojiPicker.classList.remove('active');
            }
        });
    }

    initializeEmojis() {
        const emojis = ['😊', '😂', '❤️', '👍', '😍', '🎉', '🌟', '🤔', '😎', '🙌'];
        emojis.forEach(emoji => {
            const span = document.createElement('span');
            span.textContent = emoji;
            span.addEventListener('click', () => {
                this.messageInput.value += emoji;
                this.emojiPicker.classList.remove('active');
                this.messageInput.focus();
            });
            this.emojiPicker.appendChild(span);
        });
    }

    sendMessage() {
        const message = this.messageInput.value.trim();
        if (message) {
            this.addMessage({
                user: this.currentUser,
                text: message,
                timestamp: new Date(),
                isSent: true
            });
            this.messageInput.value = '';
            this.simulateResponse();
        }
    }

    addMessage({ user, text, timestamp, attachments = [], isSent = false }) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isSent ? 'sent' : ''}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = user.name.charAt(0).toUpperCase();

        const content = document.createElement('div');
        content.className = 'message-content';

        const info = document.createElement('div');
        info.className = 'message-info';
        info.innerHTML = `
            <span class="sender">${user.name}</span>
            <span class="timestamp">${this.formatTimestamp(timestamp)}</span>
        `;

        const textElement = document.createElement('div');
        textElement.className = 'message-text';
        textElement.textContent = text;

        content.appendChild(info);
        content.appendChild(textElement);

        if (attachments.length > 0) {
            const attachmentsDiv = document.createElement('div');
            attachmentsDiv.className = 'message-attachments';
            attachments.forEach(attachment => {
                if (attachment.type.startsWith('image/')) {
                    const img = document.createElement('img');
                    img.src = attachment.url;
                    attachmentsDiv.appendChild(img);
                } else {
                    const file = document.createElement('div');
                    file.className = 'file-attachment';
                    file.innerHTML = `
                        <i class="far fa-file"></i>
                        <span>${attachment.name}</span>
                    `;
                    attachmentsDiv.appendChild(file);
                }
            });
            content.appendChild(attachmentsDiv);
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);

        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatTimestamp(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    handleTyping() {
        this.typingIndicator.style.display = 'block';
        clearTimeout(this.typingTimeout);
        this.typingTimeout = setTimeout(() => {
            this.typingIndicator.style.display = 'none';
        }, 1000);
    }

    simulateResponse() {
        const responses = [
            '¡Interesante punto de vista!',
            '¿Podrías explicar más sobre eso?',
            'Estoy de acuerdo contigo.',
            'Gracias por compartir.',
            '¡Excelente observación!'
        ];

        setTimeout(() => {
            this.addMessage({
                user: {
                    id: 'bot',
                    name: 'Bot Amigable'
                },
                text: responses[Math.floor(Math.random() * responses.length)],
                timestamp: new Date()
            });
        }, 1000);
    }

    simulateOnlineUsers() {
        setInterval(() => {
            const randomChange = Math.random() > 0.5 ? 1 : -1;
            const currentCount = parseInt(this.onlineCount.textContent);
            const newCount = Math.max(1, currentCount + randomChange);
            this.onlineCount.textContent = newCount;
        }, 5000);

        // Inicializar con un número aleatorio
        this.onlineCount.textContent = Math.floor(Math.random() * 10) + 5;
    }

    handleImageUpload() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    this.addMessage({
                        user: this.currentUser,
                        text: '',
                        timestamp: new Date(),
                        attachments: [{
                            type: file.type,
                            url: e.target.result,
                            name: file.name
                        }],
                        isSent: true
                    });
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    }

    handleFileUpload() {
        const input = document.createElement('input');
        input.type = 'file';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                this.addMessage({
                    user: this.currentUser,
                    text: `Archivo adjunto: ${file.name}`,
                    timestamp: new Date(),
                    attachments: [{
                        type: file.type,
                        name: file.name
                    }],
                    isSent: true
                });
            }
        };
        input.click();
    }
}

// Inicializar el chat
const chat = new Chat();




// Gallery Modal Functionality
document.querySelectorAll('.folder-content img').forEach(img => {
    img.addEventListener('click', function() {
        const modal = document.getElementById('mediaModal');
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `<img src="${this.src}" alt="${this.alt}" style="max-width: 100%; height: auto;">`;
        modal.style.display = 'block';
    });
});
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('mediaModal').style.display = 'none';
});

// Chat functionality initialization
document.addEventListener('DOMContentLoaded', () => {
    const chat = new Chat();  // Chat class is already defined and implemented
});

// Email and Social Login Buttons
document.querySelectorAll('.social-btn').forEach(button => {
    button.addEventListener('click', function() {
        const platform = this.classList.contains('gmail') ? 'gmail' :
                         this.classList.contains('outlook') ? 'outlook' : 'facebook';
        alert(`Redirigiendo a ${platform} para iniciar sesión.`);
    });
});
