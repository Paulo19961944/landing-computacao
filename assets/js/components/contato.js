/* Componente: Contato */
window.AcademiaTech = window.AcademiaTech || {};
window.AcademiaTech["contato"] = `
<section class="contact-section">

    <div class="container">

        <div class="section-header text-center">

            <span class="badge-custom">

                <i class="fa-solid fa-envelope"></i>

                Contato

            </span>

            <h2>

                Vamos conversar sobre

                sua evolução

            </h2>

            <p>

                Envie uma mensagem e nossa equipe
                entrará em contato com você.

            </p>

        </div>

        <div class="row justify-content-center">

            <div class="col-lg-10">

                <div class="contact-card">

                    <div class="row g-5">

                        <div class="col-lg-5">

                            <div class="contact-info">

                                <h2>

                                    Fale conosco

                                </h2>

                                <p>

                                    Preencha o formulário ou utilize
                                    um de nossos canais de atendimento.

                                </p>

                                <div class="contact-item">

                                    <div class="icon">

                                        <i class="fa-solid fa-envelope"></i>

                                    </div>

                                    <div>

                                        <h4>E-mail</h4>

                                        <p>contato@academiatech.com.br</p>

                                    </div>

                                </div>

                                <div class="contact-item">

                                    <div class="icon">

                                        <i class="fa-solid fa-phone"></i>

                                    </div>

                                    <div>

                                        <h4>WhatsApp</h4>

                                        <p>(11) 99999-9999</p>

                                    </div>

                                </div>

                                <div class="contact-item">

                                    <div class="icon">

                                        <i class="fa-solid fa-location-dot"></i>

                                    </div>

                                    <div>

                                        <h4>Localização</h4>

                                        <p>Online — Brasil</p>

                                    </div>

                                </div>

                            </div>

                        </div>

                        <div class="col-lg-7">

                            <form class="contact-form" id="contactForm" novalidate>

                                <div class="row g-3">

                                    <div class="col-md-6">

                                        <label class="form-label" for="name">Nome</label>

                                        <input type="text" class="form-control" id="name"
                                            placeholder="Seu nome" required>

                                    </div>

                                    <div class="col-md-6">

                                        <label class="form-label" for="email">E-mail</label>

                                        <input type="email" class="form-control" id="email"
                                            placeholder="seu@email.com" required>

                                    </div>

                                    <div class="col-12">

                                        <label class="form-label" for="message">Mensagem</label>

                                        <textarea class="form-control" id="message"
                                            placeholder="Conte um pouco sobre o que você procura..."
                                            required></textarea>

                                    </div>

                                    <div class="col-12">

                                        <button type="submit" class="btn-custom btn-primary">

                                            Enviar mensagem

                                            <i class="fa-solid fa-paper-plane"></i>

                                        </button>

                                    </div>

                                </div>

                                <div id="formStatus" class="form-status"></div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</section>
`;

