import { ChevronDown, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navbar } from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 md:px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white z-0" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="mb-8 relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-blue-500">
            <Image
              src="/foto.jpg"
              alt="Jonathan Manuel Llanos Ruiz"
              width={160}
              height={160}
              className="object-cover"
              priority
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Jonathan Manuel Llanos Ruiz</h1>
          <h2 className="text-xl md:text-2xl font-medium mb-6 text-blue-600">
            Ingeniero de Sistemas y Tecnólogo en Análisis y Desarrollo de Software
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Experiencia en administración funcional de sistemas, soporte técnico y gestión del SGDEA en el sector
            público. Especializado en optimización de procesos, automatizaciones y mejora continua de plataformas
            digitales.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="#contact">Contactarme</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="#documents">Ver Documentos</Link>
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Link href="#about">
            <ChevronDown className="h-8 w-8 text-blue-500" />
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Sobre Mí</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg text-gray-700 mb-4">
              Ingeniero de Sistemas y Tecnólogo en Análisis y Desarrollo de Software, con experiencia en administración
              funcional de sistemas, soporte técnico y gestión del SGDEA en el sector público.
            </p>
            <p className="text-lg text-gray-700">
              Especializado en la optimización de procesos mediante parametrización, seguimiento operativo de
              automatizaciones, atención de incidentes y mejora continua de plataformas digitales. Destacado por el
              trabajo colaborativo, la resolución práctica de problemas y la implementación de soluciones tecnológicas
              eficientes.
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Educación</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Especialización en Transformación Digital</h3>
                <p className="text-gray-500 mb-2">Corporación Unificada Nacional de Educación Superior (CUN)</p>
                <p className="text-blue-600 font-medium">En curso</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Ingeniería de Sistemas</h3>
                <p className="text-gray-500 mb-2">Corporación Unificada Nacional de Educación Superior (CUN)</p>
                <p className="text-gray-700">2025</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Tecnólogo en Análisis y Desarrollo de Software</h3>
                <p className="text-gray-500 mb-2">Centro de Electricidad, Electrónica y Telecomunicaciones (SENA)</p>
                <p className="text-gray-700">2024</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Experiencia Profesional</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:justify-between mb-4">
                  <h3 className="text-xl font-bold">Profesional 2</h3>
                  <p className="text-gray-500">Diciembre 2025 - Julio 2026</p>
                </div>
                <p className="text-gray-700 font-medium mb-2">PGD - Procesos de Gestión Documental</p>
                <p className="text-gray-700">
                  Gestiona la administración funcional, parametrización y soporte integral del SGDEA en el Ministerio de
                  Educación Nacional, asegurando el flujo operativo, la atención de PQRSDF y la implementación de
                  requerimientos técnicos.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:justify-between mb-4">
                  <h3 className="text-xl font-bold">
                    Radicador en Comunicaciones Oficiales y Técnico en Gestión Documental
                  </h3>
                  <p className="text-gray-500 md:whitespace-nowrap md:ml-4">Abril 2025 - Noviembre 2025</p>
                </div>
                <p className="text-gray-700 font-medium mb-2">Consorcio PYSKAP - Colombia</p>
                <p className="text-gray-700">
                  Administra y da soporte al sistema SGDEA del Ministerio de Educación Nacional, gestionando su
                  parametrización, atención a usuarios, generación de reportes y mejoras funcionales para optimizar la
                  gestión documental institucional.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:justify-between mb-4">
                  <h3 className="text-xl font-bold">Desarrollador Junior</h3>
                  <p className="text-gray-500">Abril 2023 - Enero 2025</p>
                </div>
                <p className="text-gray-700 font-medium mb-2">PIXEL BI SAS - Colombia</p>
                <p className="text-gray-700">
                  Apoyo en el desarrollo de módulos básicos con PHP y Scriptcase, creación de interfaces simples con
                  JavaScript, HTML5 y CSS, y colaboración en consultas básicas de bases de datos. Participación en
                  pruebas, documentación del código, solución de errores sencillos y soporte en el mantenimiento de
                  aplicaciones.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Logros</h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <h3 className="text-xl font-bold text-gray-900">Validador Masivas</h3>
                <a
                  href="https://validador-masivas.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                >
                  validador-masivas.vercel.app
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <p className="text-gray-700">
                Implementé una herramienta web de validación de archivos Excel (SGDEA-MEN) que optimizó la carga de
                destinatarios, redujo errores y mejoró la eficiencia operativa del personal encargado.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Habilidades</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "JavaScript",
              "HTML y CSS",
              "MySQL",
              "Power BI",
              "AutoCAD 2D",
              "Ofimática",
              "Atención al cliente",
              "Pensamiento lógico",
            ].map((skill) => (
              <div key={skill} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
                <p className="font-medium text-gray-800">{skill}</p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold mt-12 mb-6 text-center text-gray-900">Idiomas</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
              <p className="font-medium text-gray-800">Español: Nativo</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
              <p className="font-medium text-gray-800">Inglés: Básico (A1)</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
              <p className="font-medium text-gray-800">Portugués: Básico (A2)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section id="documents" className="py-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Documentos y Certificaciones</h2>
          <Tabs defaultValue="diplomas" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="diplomas">Diplomas</TabsTrigger>
              <TabsTrigger value="experience">Experiencia Laboral</TabsTrigger>
              <TabsTrigger value="courses">Certificaciones y Cursos</TabsTrigger>
            </TabsList>
            <TabsContent value="diplomas" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Diplomas y Títulos Académicos</h3>
                  <ul className="space-y-4">
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h4 className="font-bold">Especialización en Transformación Digital</h4>
                      <p className="text-gray-700">
                        Corporación Unificada Nacional de Educación Superior (CUN) - En curso
                      </p>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h4 className="font-bold">Ingeniería de Sistemas</h4>
                      <p className="text-gray-700">Corporación Unificada Nacional de Educación Superior (CUN) - 2025</p>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h4 className="font-bold">Tecnólogo en Análisis y Desarrollo de Software</h4>
                      <p className="text-gray-700">
                        Centro de Electricidad, Electrónica y Telecomunicaciones (SENA) - 2024
                      </p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="experience" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Certificados de Experiencia Laboral</h3>
                  <ul className="space-y-4">
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h4 className="font-bold">Profesional 2</h4>
                      <p className="text-gray-700">
                        PGD - Procesos de Gestión Documental (Diciembre 2025 - Julio 2026)
                      </p>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h4 className="font-bold">
                        Radicador en Comunicaciones Oficiales y Técnico en Gestión Documental
                      </h4>
                      <p className="text-gray-700">Consorcio PYSKAP - Colombia (Abril 2025 - Noviembre 2025)</p>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <h4 className="font-bold">Desarrollador Junior</h4>
                      <p className="text-gray-700">PIXEL BI SAS - Colombia (Abril 2023 - Enero 2025)</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="courses" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Certificaciones y Cursos</h3>
                  <ul className="space-y-4">
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className="font-bold">Diplomado virtual en Agentes de IA y Automatización con n8n</h4>
                      <span className="text-sm text-gray-500">2026</span>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className="font-bold">Diplomado Big Data</h4>
                      <span className="text-sm text-gray-500">2025</span>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className="font-bold">Curso en Análisis Exploratorio de Datos en Python</h4>
                      <span className="text-sm text-gray-500">2025</span>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className="font-bold">Diplomado Web Full Stack</h4>
                      <span className="text-sm text-gray-500">2024</span>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className="font-bold">Diplomado Desarrollo de Software y Aplicaciones Web</h4>
                      <span className="text-sm text-gray-500">2023</span>
                    </li>
                    <li className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className="font-bold">Curso en Construcción de Bases de Datos con MySQL</h4>
                      <span className="text-sm text-gray-500">2023</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Contacto</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6">Información de Contacto</h3>
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <div className="w-8 h-8 mr-3 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700">(+57) 317 8316091</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-8 h-8 mr-3 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </div>
                    <a href="mailto:jomallaru@gmail.com" className="text-gray-700 hover:text-blue-600 transition-colors">
                      jomallaru@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center">
                    <div className="w-8 h-8 mr-3 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                      </svg>
                    </div>
                    <a
                      href="https://github.com/JOMALLARU"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      github.com/JOMALLARU
                    </a>
                  </li>
                  <li className="flex items-center">
                    <div className="w-8 h-8 mr-3 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <span className="text-gray-700">Bogotá, Colombia</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6">Envíame un Mensaje</h3>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tu email"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tu mensaje"
                    ></textarea>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Enviar Mensaje</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section id="references" className="py-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Referencias Personales</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Anderson Julian Llanos Ruiz</h3>
                <p className="text-gray-700 mb-2">
                  Ingeniero de Sistemas (Especialización Seguridad Informática/ Auditoria Sistema de la Información)
                </p>
                <p className="text-gray-700 mb-1">Ministerio Nacional de Educación</p>
                <p className="text-gray-700">Teléfono: 311 591 4508</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Myriam Stella Moyano Lara</h3>
                <p className="text-gray-700 mb-2">
                  Trabajadora Social (Especialización en Derecho de Familia- Magister Asesoría Familiar)
                </p>
                <p className="text-gray-700">Teléfono: 310 805 2430</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Jonathan Llanos</h3>
              <p className="text-gray-300">Ingeniero de Sistemas y Tecnólogo en Análisis y Desarrollo de Software</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contacto</h3>
              <p className="text-gray-300 mb-2">jomallaru@gmail.com</p>
              <p className="text-gray-300 mb-2">(+57) 317 8316091</p>
              <p className="text-gray-300">Bogotá, Colombia</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Redes Sociales</h3>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/JOMALLARU"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-blue-400 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-blue-400 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Jonathan Manuel Llanos Ruiz. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}


