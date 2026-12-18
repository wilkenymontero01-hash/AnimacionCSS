# 🍰 Keny Sweets · Animación CSS

Página de una pastelería artesanal para practicar animaciones con CSS: el movimiento lo hace casi todo el CSS, con un poco de JavaScript para la tienda.

👉 **Ver en vivo:** https://wilkenymontero01-hash.github.io/AnimacionCSS/

## ✨ Qué incluye

- **Hero animado**: imagen que cambia de forma (`border-radius` en `@keyframes`), aro que gira, chispas que caen y texto con gradiente en movimiento.
- Cinta infinita (marquee) que se pausa al pasar el mouse.
- Aparición de secciones al hacer scroll con `IntersectionObserver` + transiciones.
- Tarjetas con **inclinación 3D** que sigue al puntero y brillo dinámico.
- Botones con destello, menú móvil animado y panel de pedido con `<dialog>`.
- **Pedido** guardado en el navegador y envío por correo o WhatsApp; formulario de contacto.
- Respeta `prefers-reduced-motion`.

## 🛠️ Tecnologías

HTML5 · CSS3 (`@keyframes`, `transform` 3D, `perspective`, `clip`, gradientes animados, `backdrop-filter`) · JavaScript (módulos ES, `IntersectionObserver`, `<dialog>`)

Sin frameworks ni dependencias externas: se abre directamente desde GitHub Pages.

## 📂 Estructura

```text
index.html
assets/
├── css/style.css
├── js/app.js
└── img/*.webp
```

## ▶️ Probarlo en tu computador

Como usa módulos de JavaScript, ábrelo con un servidor local (no con doble click):

```bash
python3 -m http.server 8000
# luego entra a http://localhost:8000
```

## 📝 Notas

- Precios y descripciones son de demostración.
- Para recibir pedidos por WhatsApp, escribe el número (solo dígitos, con código de país) en `CONTACTO.whatsapp` dentro de `assets/js/app.js`.

## 👩‍💻 Autora

**Wilkeny Montero** · [GitHub](https://github.com/wilkenymontero01-hash) · [LinkedIn](https://www.linkedin.com/in/wilkeny-montero-per%C3%A9z-9281b6388)
