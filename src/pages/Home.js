import React from 'react';

function Home() {
  return (
    <div style={{paddingTop: '70px', minHeight: '80vh'}}> {/* Espaciado para navbar */}

      {/* Sección Hero */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-4">¡Bienvenido a React!</h1>      {/* Título grande */}
          <p className="lead">Tu primera aplicación web moderna</p>  {/* Subtítulo */}
          <button className="btn btn-light btn-lg">Comenzar 🚀</button>
        </div>
      </section>

      {/* Sección de tarjetas */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">              {/* Tarjeta 1 */}
              <div className="card h-100">
                <div className="card-body text-center">
                  <div className="fs-1">⚛️</div>
                  <h5>React</h5>
                  <p>Componentes reutilizables</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">              {/* Tarjeta 2 */}
              <div className="card h-100">
                <div className="card-body text-center">
                  <div className="fs-1">🎨</div>
                  <h5>Bootstrap</h5>
                  <p>Diseño responsivo fácil</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">              {/* Tarjeta 3 */}
              <div className="card h-100">
                <div className="card-body text-center">
                  <div className="fs-1">🚀</div>
                  <h5>Moderno</h5>
                  <p>Tecnología del futuro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
