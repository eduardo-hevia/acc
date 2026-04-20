<style>    
.cuadro {
      width: 100%;
      border-radius: 50%;        
    }

    .credits {
        font-size: 16px;
        font-family: "Arial", sans-serif;
        font-weight: bold;
    }

    .bold {
      font-weight: bold;
      font-family: "Arial", sans-serif;
    }

    .f-size-12 { font-size: 12px; }

    .info {
        font-size: 10px;
        font-family: "Arial", sans-serif;
        color: #A2AF1F;
        background: black;
    }

    .row {
        display: flex;
    }

    .tooltip {
      position: relative;
      cursor: pointer;
      width: 5%;    
      animation: jumpAnimation 1s linear infinite;
    }

    .tooltip::after {
      content: attr(title);
      background-color: #333;
      color: #fff;
      padding: 5px;
      position: absolute;
      z-index: 1;
      bottom: 125%;
      left: 50%;
      transform: translateX(-50%);
      white-space: nowrap;
      border-radius: 5px;
      opacity: 0.9;
      font-size: 12px;
      visibility: hidden;
    }

    .tooltip:hover {
      animation: none;
    }

    .tooltip:hover::after {
      visibility: visible;
    }

    .bt-logo {
      animation: rotateAnimation 15s linear infinite;
    }

    .bt-logo:hover {      
      animation: rotateAnimation 1s linear infinite;
    }
    
    .-bantrab-full-logo {
      animation: rotateAnimation2 4s linear infinite;
    }

    .-bantrab-full-logo:hover {
      animation: manyRotate 0.5s linear;
    }

    .nest-title {
      align-items: center;
      justify-content: center;
      display: flex;
      position: relative;
      margin-top: 5rem;
      margin-bottom: 6rem;
    }

    .nest-title h1 {
      color: #fff;
      font-size: 8em;
      position: absolute;
      letter-spacing: 5px;
    }

    .nest-title h1:nth-child(1) {
      color: #dedede;
      -webkit-text-stroke: 1.5px #df1d6a;
    }

    .nest-title h1:nth-child(2) {
      color: #fff100;
      -webkit-text-stroke: 1.5px #df1d6a;
      animation: animate 3s ease-in-out infinite;
    }

    @keyframes animate {
      0% {
        clip-path: polygon(
          0% 45%,
          16% 44%,
          33% 50%,
          54% 60%,
          70% 61%,
          84% 59%,
          100% 52%,
          100% 100%,
          0% 100%
        );
      }

      100% {
        clip-path: polygon(
          0% 45%,
          16% 44%,
          33% 50%,
          54% 60%,
          70% 61%,
          84% 59%,
          100% 52%,
          100% 100%,
          0% 100%
        );
      }

      50% {
        clip-path: polygon(
          0% 70%,
          15% 65%,
          34% 66%,
          51% 62%,
          67% 50%,
          84% 45%,
          100% 46%,
          100% 100%,
          0% 100%
        );
      }
    }

    @keyframes manyRotate {
      0%, 40%, 80% {
        transform: rotateY(0deg);
      }
      20%, 60%, 100% {
        transform: rotateY(360deg);
      } 
    }

    @keyframes jumpAnimation {
      0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
      }
      40% {
        transform: translateY(-16px);
      }
      60% {
        transform: translateY(-8px);
      }
    }

    @keyframes rotateAnimation2 {
      0%, 65% {
        transform: rotate(0deg);
      }
      10%, 30%, 50% {
        transform: rotate(3deg);
      }
      20%, 40%, 60% {
        transform: rotate(-3deg);
      }
      100% {
        transform: rotateY(360deg);
      }
    }

    @keyframes rotateAnimation {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
</style>


<h1 align="center">React</h1>
<h2 align="center">Plantilla de proyecto</h3>

<p align="center">
  <a href="https://es.react.dev/">
    <svg width="20%" height="100%" viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-sm me-0 w-10 h-10 text-link dark:text-link-dark flex origin-center transition-all ease-in-out"><circle cx="0" cy="0" r="2" fill="currentColor"></circle><g stroke="currentColor" stroke-width="1" fill="none"><ellipse rx="10" ry="4.5"></ellipse><ellipse rx="10" ry="4.5" transform="rotate(60)"></ellipse><ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse></g></svg>
  </a>  
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-V18.2-blue?style=flat&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/React%20Router%20DOM-V6.22.3-pink?style=flat&logo=react-router" alt="React Router DOM" />
  <img src="https://img.shields.io/badge/Bootstrap-V5.3.3-skyblue?style=flat&logo=bootstrap" alt="Bootstrap" />
  <img src="https://img.shields.io/badge/Material--UI%20Icons-V5.5.14-aqua?style=flat&logo=MUI" alt="Material-UI Icons" />
  <img src="https://img.shields.io/badge/React--Bootstrap-V2.10.2-blue?style=flat&logo=bootstrap" alt="React-Bootstrap" />
  <img src="https://img.shields.io/badge/REDUX-V5.0.1-white?labelColor=gray&style=flat&logo=REDUX&logoColor=BLUE" alt="REDUX" />
  <img src="https://img.shields.io/badge/RTK-2.2.3-white?labelColor=gray&style=flat&logo=REDUX&logoColor=BLUE" alt="RTK" />
</p>

<p align="center">
  <a href="">
    <img src="https://img.shields.io/badge/LICENSE-Direccion%20de%20Ingenieria%20de%20Software-fff100
    " alt="Angular on npm" />
  </a>&nbsp;
  <a href="">
    <img src="https://img.shields.io/badge/Created By-Desarrollo%20de%20Nuevos%20Servicios%20TI-df1d6a
    " alt="Angular on npm" />
  </a>&nbsp;
  <a href="https://dev.azure.com/AgilidadBantrab/Desarrollo%20de%20nuevos%20servicios%20TI/_git/template-nestjs">
    <img src="https://img.shields.io/badge/Colaborators-3-188383
    " alt="Angular on npm" />
  </a>&nbsp;
</p>

<p align="center">
  <a href="https://www.bantrab.com.gt/">
    <img src="https://img.shields.io/badge/POWERED%20BY-BANTRAB-dedede?style=for-the-badge" alt="CI status" />
  </a>&nbsp;
</p>

<p align="center">
    <img src="https://play-lh.googleusercontent.com/ChQVedzbg-8lzRuBPcr7m9FGGe4XF62U3yoPQ6s1FBnQj1ZkKPiUpJOmATSKjegeJQ=w600-h300-pc0xffffff-pd" alt="BT-LOGO" class="bt-logo">
</p>

<p align="center">
  Esta plantilla ha sido diseñada para el uso en el área de tecnología, con el propósito de facilitar el trabajo y la configuración de React con Tailwind. En esta plantilla, se incluyen módulos, dashboard, componentes, hooks, router, login y una landing page de ejemplo.

    Se recomienda seguir el patrón diseñado para lograr un mantenimiento a largo plazo más óptimo.
</p>

# Tabla de Contenidos
<ul>
  <li><a href="#stack-utilizado">Stack utilizado</a></li>
  <li><a href="#pre-requisitos">Requisitos</a></li>
  <li><a href="#despliegues">Despliegues</a>
    <ul>
      <li><a href="#primeros-pasos">Primeros pasos</a></li>
      <li><a href="#local">Local</a></li>
      <li><a href="#docker">Docker</a></li>
      <li><a href="#kubernetes">Kubernetes</a></li>
    </ul></li>
  <li><a href='#pruebas-automatizadas'>Pruebas automatizadas</a></li>
  <li><a href='#rtk'>RTK (Redux Toolkit)</a></li>
  <li><a href="#preguntas-frecuentes">Preguntas frecuentes</a></li>
  <li><a href="#estructura-del-proyecto">Estructura del proyecto</a></li>
  <li><a href="#colaboradores">Colaboradores</a></li>
</ul>

<hr />

## Stack-utilizado

* <a href="https://nodejs.org/en"><img src="https://img.shields.io/badge/Node.js-V20.12.2-RoyalBlue?labelColor=Lime&style=for-the-badge&logo=Node.js&logoColor=white&link=https://nodejs.org/en" alt="Node.js" /></a>
* <a href="https://react.dev/"><img src="https://img.shields.io/badge/React.js-V18.2.0-blue?labelColor=RoyalBlue&style=for-the-badge&logo=React&logoColor=white&link=https://react.dev/" alt="React.js" /></a>
* <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/Docker-v4.27.0-2E99A6?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" /></a>
* <a href="https://kubernetes.io/releases/download/"><img src="https://img.shields.io/badge/Kubernetes-v1.29.2-3069A2?style=for-the-badge&logo=kubernetes&logoColor=white" alt="CI status" /> </a>

## Pre-Requisitos

* [Visual Studio Code](https://code.visualstudio.com/docs/?dv=win64user)
* [Node JS](https://nodejs.org/en/download)
* [Docker](https://www.docker.com/)
* [Kubernetes](https://kubernetes.io/releases/download)

<hr />

## Despliegue

Este proyecto cuenta con varias maneras de hacer un despliegue las cuales son, despliegue local, despliegue por medio de docker y despliegue por medio de kubernetes.

<details id="primeros-pasos">
<summary>Pasos generales</summary>
<h3>Recomendaciones</h3>
<p>Se recomienda instalar todo lo necesario para hacer los tres metodos de despliegue, en caso que uno no funcione, en caso de necesitar ayuda con alguna instalación podria comunicarse con cualquiera de los colaboradores de este proyecto.</p>
<h3>Instalaciones</h3>
<p>Las instalaiciones necesarias para este proyecto son:

1. Node.js (local): la instalacion de Node.js es necesaria para el funcionamiento correcto de la aplicacion, esta instalacion es necesaria para poder correr el proyecto localmente.
2. npm (local): la instalacion de npm no suele ser necesaria ya que esta instalacion viene en el paquete de Node.js, en algunos casos o sistemas operativos puede llegar a ser necesario
3. Docker (docker): en el caso de docker solamente puede instalarse docker y con esto es suficiente para hacer el despliegue por medio de docker.
4. Minikube - Docker Desktop (kubernetes) en el caso de kubernetes debemos ser capaces de montar un cluster de kubernetes, ya sea en nuestra maquina local o en un servicio en la nube, ya sea privado o publico. Minikube y Docker Desktop son una alternativa para correr el proyecto en una maquina particular.

Estas instalaciones son necesarias para poder correr el proyecto tanto en una maquina local como un servidor remoto, para sus despliegues en produccion.
</p>  
</details>

<details id="local">
<summary>Local</summary>
<p>Para el despliegue local deben tenerse listas las instalacionres respectivas (nodejs, npm) y pueden tenerse otras instalaciones como puede ser yarn en caso que este administrador de paquetes sea mas de su agrado.</p>

<p>Para la instalacion de todas las dependencias debe utilizarse el siguiente comando

    npm i
o en caso de utilizar yarn podria utilizarse este comando

    yarn

Luego de la instalacion solamente debe ejecutarse el script de desarrollo el cual es 

    npm run dev
o en su defecto

    yarn dev

En caso quisiera ejecutarse otro comando pueden validarse estos comandos en el apartado de scripts del package.json.
</p>
</details>

<details id="docker">
<summary>Docker</summary>
<p>Para el despliegue utilizando Docker unicamente debe de instalarse Docker desktop para poder manejar, crear, consultar, etc. Las imagenes de docker correspondientes a este proyecto</p>

<p>En caso deba generarse la imagen esta imagen debe ser generada en base al archivo Dockerfile utilizando el siguiente comando 

    docker build -t serviciosnuevos/frontend-template:latest
En caso de no querer utilizar la etiqueta `<latest>` esta puede ser cualquier otra etiqueta.
</p>
<p>Luego de crear la imagen esta debe ejecutarse con el comando

    docker run -p 80:80 --name frontend-template-container serviciosnuevos/frontend-template:<tag>
al momento de correr este comando la imagen creara un contenedor el cual se ubicara en el puerto 80 con la aplicacion corriendo correctamente.
  
</p>
</details>
<details id="docker-compose">
<summary>Docker-Compose</summary>
<p>Para el despliegue con Docker-Compose unicamente debe de instalarse Docker desktop, para poder crear la imagen y hacer el despliegue de la misma.

En el caso de docker compose unicamente debe de ejecutarse el comando.

    docker compose up

Una vez ejecutando este comando pueden visualizarse los logs del nginx ejecutando la aplicacion de react.

En caso de no querer visualizar los logs puede utilizarse el comando.

    docker compose up -d
<p>
</details>
<details id="kubernetes">
<summary>Kubernetes</summary>
<p>
Para el despliegue utilizando kubernetes se deben utilizar los archivos de configuraciond de kubernetes y en caso de ser localmente se debe actualizar el archivo hosts del sistema, para agregar: 

    127.0.0.1 frontend-template.dev

La ubicacion del archivo en Windows es ```C:\Windows\System32\drivers\etc\hosts```
En el caso de linux la ubicacion es ```/etc/hosts```
</p>
<h3>Ingress</h3>
<p>
Para el correcto funcionamiento de nuestro cluster de kubernetes se decidio configurar un servicio de ingress para nuestra aplicacion, para poder levantar esta configuracion debemos correr el siguiente comando 

    kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.2/deploy/static/provider/cloud/deploy.yaml

En caso de querer vereficar los pods de ingres podemos correr el siguiente comando 

    kubectl get pods --namespace=ingress-nginx

<h3> Creacion de certificados (opcional) </h3>

En caso de tener problemas con los certificados ssl podemos correr el siguiente comando

    npm run ssl 

este comando se utiliza para poder certificar la ruta a la cual nos conectaremos, este comando se descompone en la siguiente linea.

    mkcert frontend-template.dev && kubectl create secret tls frontend-template.ssl --cert=frontend-template.dev.pem --key=frontend-template.dev-key.pem

<h3> Aplicacion de configuracion de kubernetes </h3>

el siguiente paso para correr nuestra aplicacion es aplicar la configuracion de kubernetes, la cual se encuentra en los archivos de `infra/k8s` estas configuraciones pueden correrse manualmente o con el siguiente comando 

    npm run magic

el cual se descompone en el siguiente comando

    kubectl apply -f infra/k8s/

en caso quiera eliminarse el despliegue pude utilizarse el siguiente comando 

    npm run unmagic
  
el cual se descomponen de la siguiente manera

    kubectl delete -f infra/k8s/

<strong> En caso de tener problemas por favor validar los pasos anteriores y que la imagen de docker este creada y llamada de la forma correcta, de no funcionar ninguna de estas soluciones comunicarse con cualquiera de los colaboradores </strong>
</p>
</details>

## Pruebas automatizadas

<p>Las pruebas automatizadas se realizaron con la libreria Jest, la cual se encuentra en el package.json, en el apartado de devDependencies

Esta libreria nos permite hacer pruebas automatizadas y validar que nuestros desarrollos no interfieran con las funcionalidades anteriores.</p>

<p>Las pruebas realizadas con esta plantilla validan todos los componentes al igual que los helpers y hooks de una manera basica.</p>

<p>

Estas pruebas se encuentran en la ruta `test/` y pueden correrse con el comando 

    npm run test

este comando validara si todas las pruebas han sido completadas exitosamente, en caso de crear nuevas funcionalidades o cambiar el funcionamiento de componentes de esta plantilla se sugiere cambiar los test de igual manera para que estos coincidan con los requerimientos planteados con el proyecto.
</p>

## RTK

Redux Toolkit (RTK) es el enfoque oficial recomendado para escribir logica en Redux. Este toolkit proporciona buenas practicas y simplifica la mayoria de tareas de redux al minimizar la cantidad de codigo escrito.

Entre sus caracteristicas principales estan:

* Simplificacion de configuracion de Store
* Reducers y acciones
* Mutavilidad
* Herramientas de desarrollo (DevTools)

### RTK Query

RTK Query es una de las opciones de RTK mas utilizadas, esta nos permite hacer peticiones http a un endpoint de nuestra conveniencia.

Entre sus caracteristicas principales estan:

* Auto-caching
* Polling
* Optimizacion
* Mutaciones

### Configuraciones

La configuracion del store de la aplicacion se encuentra en la carpeta de `src/store/`, esta cuenta con la configuracion de dos slices, `auth` y `user`.

### Explicacion de slices

* auth: el slice `auth` nos ayuda en la autenticación de usuarios en la aplicación haciendo posible validar si la sesion esta iniciada en esta aplicación, este slice utiliza Redux unicamente, y cuenta con las funciones de login y logout de la aplicación, descritas en el slice correspondiente `src/store/slices/authSlice.ts`
* user: el "slice" funciona con RTK Query por lo que nos sirve para hacer consumos a nuestra api dummy, podemos hacer consumo a esta api por medio de los hooks que nos proporciona, los consumos configurados son:

  * useGetUserQuery
  * useGetCommentsQuery
  * usePostUserMutation

### Como acceder a Redux

Para acceder a las variables declaradas en redux tenemos dos posibles esenarios

1. Utilizando RTK Query: al utilizar RTK Query solamente podemos acceder a las variables por medio de los hooks que nos brinda esta herramienta, en el caso de los metodos GET podemos obtener la información siempre que necesitemos, y nuestro API se encargara de almacenarlo y hacer cambios en el estado de esta variable. En el caso de los POST funciona de igual manera, pero si necesitamos almacenar la informacion de la respuesta esta debe de almacenarse en un slice diferente.
2. Utilizando unicamente Redux: al momento de utilizar redux unicamente, podemos acceder a las variables utilizando `dispatch` y `useSelector`, estas implementaciones pueden visualizarse en los componentes de `<NavBar>` y `<TemplateRoutes>`.

## Preguntas Frecuentes

<details>
<summary>¿Qué tipo de despliegue es mejor?</summary>
<br/>
<p>
Depende que quieras hacer con el despliegue.

1. En caso de querer desarrollar recomendaria utilizar el despliegue local, dada su simplicidad para desarrollo y poder utilizar watch para poder hacer actualizaciones en la aplicación de manera mas rapida.
2. En caso de querer probar la imagen de docker para un entorno productivo esta es la mejor opcion, ya que no se debe validar ningun tema de despliegue en un kluster sino unicamente crear un contenedor con la imagen de docker.
3. En caso de hacer un despliegue en un entorno como producción o desarrollo en el cual se necesita cierta estabilidad el despliegue con kubernetes es el mas adecuado.
</p>
</details>

<details>
<summary>¿Qué es y qué hace cada archivo de kubernetes?</summary>
<br/>
<p>
Los archivos de Kubernetes tienen la información tanto del ingress como del despliegue de la aplicación.

1. **frontend-depl.yaml**: Contiene la información del despliegue y la creación del servicio frontend de la aplicación. Esta configuración utiliza la imagen de docker creada anteriormente segun el readme y esta se encarga de mantener el contenedor accesible por una red interna.
2. **ingress-srv.yaml**: Ingress es el servicio que recibe y redirige el tráfico a los diferentes servicios configurados en el cluster, en este caso solamente los redirige al servicio frontend, ya que es el único existente.
</p>
</details>

<details>
<summary>¿Cómo esta construido el Dockerfile?</summary>
<br/>
<p>
El archivo Dockerfile se utiliza para construir la imagen de la aplicación y consta de varios apartados necesarios para su construcción.

1. **Instalacion de dependencias**: Para la instalación de dependencias se necesita copiar el archivo de package.json unicamente, este se copia y se instalan todas las dependencias especificadas en este archivo, para que se pueda generar el compilado de la aplicación.
2. **Copiar archivos de aplicación**: Para poder generar el compilado, debemos copiar todos los archivos de la aplicación utilizados en desarrollo, luego de esto se puede generar el proyecto compilado utilizando el comando de npm run build.
3. **Generar proyecto para despliegue productivo**: Al generar el despliegue este puede ser utilizado luego para su despliegue productivo, este debe levantarse con un servidor de nginx.
4. **Settear servicio de nginx**: Para setear el servicio de nginx se utilizo otra imagen como base y se utilizo la configuración predeterminada de nginx para poder levantar este servidor.
5. **Levantar servicio productivo**: La aplicación se levantó ya utilizando nginx y siendo esta la manera de lenvatar la aplicación de manera productiva, este servicio estara alojado en el puesto 80.
</p>
</details>

<details>
<summary>¿Qué hacer en caso de tener problemas con algun tipo de despliegue?</summary>
<br/>
<p>
En caso de tener problemas al momento de hacer un tipo de despliegue, por favor leer nuevamente el manual de iniciación, en caso de no poder resolver estos problemas puede comunicarse con la Coordinación de desarrollo de nuevos servicios TI o directamente con los colaboradores de la plantilla en el apartado de "Colaboradores".
</p>
</details>

<details>
<summary>¿Puedo tener varios tipos de despliegue al mismo momento?</summary>
<br/>
<p>
Sí, pueden tener se la cantidad de despliegues que quieras y necesites al mismo tiempo. sin embargo debe tomar en cuenta el tema de puertos, hosts, etc. Para que estos despliegues no choquen entre ellos.
</p>
</details>

<details>
<summary>¿Qué diferencia tiene utilizar Docker o Kubernetes?</summary>
<br/>
<p>
El enfoque de estas dos implementaciones es diferente, por esta razón debemos de utilizar estos despliegues de maneras diferentes, dado que cada uno cuenta con ciertas betajas y desventajas.

* **Docker**: Al utilizar docker nos permite cierta configuración local, esto nos permite la personalización de mas parametros ya que unicamente hara funcionar el contenedor de la aplicación. Este metodo de despliegue se recomienda especialmente para temas de funcionamiento de la aplicación.
* **Kubernetes**: Al momento de utilizar kubernetes contamos con una configuración predeterminada, esta nos permite conectarnos a la aplicación a travez de ingress, esto nos puede servir mucho mas en un ambiente productivo, en lo que nos interesa es hacer el despliegue y tener cierta politica de privacidad un poco mas estricta.
</p>
</details>

<details>
<summary>¿Por qué utilizar RTK?</summary>
<br/>
<p>
La utilización de RTK es una decisión la cual busca optimizar el flujo de trabajo con respecto al manejo de variables de estado (variables que pueden accederse de cualquier lugar de la aplicación).

La utilización de RTK nos permite reducir la complejidad técnica y con esto mejorar la mantenibilidad y escalabilidad de esta aplicación, además de incluir en su utilización buenas prácticas de manera nativa.
</p>
</details>


<h2 id="contributors"> Colaboradores </h2>

<p float="left">
    <div class="row" id="xd">
        <a href="mailto:kevinh_gonzalez@bantrab.com" oncontextmenu="copyMail(event, 'kevinh_gonzalez@bantrab.com')" class="tooltip" style="width: 5%" title="Kevin H. Gonzalez">
            <img class="cuadro" src="https://api.dicebear.com/7.x/personas/svg?seed=KevinH-Gonzalez" width="15%"/>
        </a>
       
   </div>
</p>

<p class="info" align="center"> 
Ponte en contacto con nosotros en caso de tener dudas o consultas. Puedes hacer clic sobre el icono del colaborador que desees contactar (al pasar el cursor por encima de cada icono, se mostrará el nombre), o puedes hacer clic derecho sobre el icono para copiar automáticamente el correo electrónico. 
</p>

<details>
  <summary> Contactos </summary>
  <p>

  - Kevin H. Gonzalez: kevinh_gonzalez@bantrab.com

  
  </p>
</details>

<hr>

<p align="center">
    <a href="https://www.bantrab.com.gt/">
        <img class="bantrab-full-logo" src="https://seeklogo.com/images/B/bantrab-logo-9F94C40D14-seeklogo.com.png"/>
    </a>
</p>

<p align="center" class="credits">
    Coordinacion de Desarrollo de Nuevos Servicios TI © 2024
</p>



<script>
    function copyMail(event, mail) {
      event.preventDefault();

      var textarea = document.createElement("textarea");
      textarea.value = mail;
      document.body.appendChild(textarea);

      textarea.select();
      
      document.execCommand("copy");

      document.body.removeChild(textarea);
    }

    function injectInitialComponents() {
      var divNestTitle = document.getElementById('nest-title');
      var nestTitleNewH1 = document.createElement('h1');
      var nestTitleText = document.createTextNode('Nest JS');
      nestTitleNewH1.appendChild(nestTitleText);

      divNestTitle.appendChild(nestTitleNewH1);
    }

    window.onload = injectInitialComponents;
</script>