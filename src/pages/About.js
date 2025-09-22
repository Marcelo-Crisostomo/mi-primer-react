import React from 'react';

function About() {
  return (
    <div style={{paddingTop: '70px', minHeight: '80vh'}}>

      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4">Sobre Nosotros</h1>         {/* Título */}
              <p className="lead">Enseñamos React de forma fácil</p> {/* Descripción */}
              <p>Nuestra misión es hacer el aprendizaje divertido y accesible para todos.</p>
            </div>

            <div className="col-lg-6">
              <div className="bg-primary text-white p-5 rounded text-center">
                <div className="fs-1">👥</div>              {/* Emoji grande */}
                <h3>Nuestro Equipo</h3>
                <p>Desarrolladores apasionados por enseñar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de valores */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2>¿Por qué elegirnos?</h2>
          <div className="row mt-4">
            <div className="col-md-3">
              <div className="fs-1">🎯</div>
              <h5>Enfoque</h5>
              <p>Enseñanza clara y práctica</p>
            </div>
            <div className="col-md-3">
              <div className="fs-1">💡</div>
              <h5>Innovación</h5>
              <p>Métodos modernos de enseñanza</p>
            </div>
            <div className="col-md-3">
              <div className="fs-1">🤝</div>
              <h5>Comunidad</h5>
              <p>Aprendizaje colaborativo</p>
            </div>
            <div className="col-md-3">
              <div className="fs-1">⭐</div>
              <h5>Calidad</h5>
              <p>Los mejores resultados</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
