

export default function Sobre() {

    return (
        <div className="bg-azul-escuro w-100">

            <div className="container py-4">

                <div className="row align-items-center">


                    {/* SOBRE */}
                    <div className="carousel-item active">
                        <div className="bg-white rounded-4 p-4 p-md-5">

                            <h2 className="fw-semibold mb-3">
                                Sobre a Dra. Celia
                            </h2>

                            <p className="text-secondary lh-lg">
                                Dra. Celia A. W. Yamauchi formou-se pela
                                Faculdade de Odontologia de Santo Amaro
                                (atual UNISA) em 1994, estagiou por 3 anos
                                em odontopediatria, concluiu o curso de
                                odontologia miofuncional, prótese fixa
                                imediata e Auriculoterapia.
                            </p>

                            <div className="border-start border-4 border-primary bg-light p-3 mt-4">
                                <p className="fst-italic text-secondary mb-2">
                                    “Prezo, além de conhecimento de materiais
                                    e técnicas novas, através da participação
                                    de congressos, cursos de atualização e
                                    aperfeiçoamento, uma odontologia
                                    humanizada, onde o paciente seja tratado
                                    de maneira individualizada e acolhedora.”
                                </p>

                                <small className="fw-semibold text-primary">
                                    Dra. Celia A. W. Yamauchi
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    )
}