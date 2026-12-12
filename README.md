# Ópticas del Rey · Landing page desplegada en Azure (Virtual Machine)

Sitio web informativo de **Ópticas del Rey**, negocio familiar con más de 10 años de experiencia en salud visual en la costa de Jalisco. Este repositorio contiene la landing page de la Actividad 1, ahora desplegada en una máquina virtual de **Microsoft Azure**.

**Página desplegada:** http://opticasdelrey-jr.centralus.cloudapp.azure.com

## Estructura del proyecto

```
├── index.html   # Página principal (inicio, servicios, especialistas, sucursales, contacto)
├── styles.css   # Estilos personalizados y colores de la marca
├── script.js    # Interactividad (modal, horario, envío del formulario)
└── README.md    # Documentación del proyecto
```

## Tecnologías

- HTML5, CSS3 y JavaScript
- Bootstrap 5 y Bootstrap Icons (CDN)
- Google Fonts (Inter)
- Servidor web Apache 2.4 sobre Ubuntu Server 24.04 LTS

## Secciones y branding

- Inicio con carrusel y eslogan, servicios con precios, especialistas, sucursales (Manzanillo, Melaque y La Huerta) y formulario de contacto/pedidos.
- Paleta de la marca: azul profundo `#003366`, dorado `#c99c00`, amarillo claro `#ffd966` y gris claro `#f8faff`.
- Diseño responsivo para escritorio, tablet y móvil.

## Infraestructura en Azure

| Elemento | Valor |
|---|---|
| Grupo de recursos | `rg-actividad2-landing` |
| Máquina virtual | `vm-opticasdelrey` (Ubuntu 24.04 LTS) |
| Tamaño | `Standard_D2als_v6` (2 vCPU, 4 GB RAM) |
| Región | Central US (`centralus`) |
| DNS público | `opticasdelrey-jr.centralus.cloudapp.azure.com` |
| Puertos abiertos (NSG) | 22 (SSH) y 80 (HTTP) |

## Despliegue

1. Crear el grupo de recursos y la máquina virtual desde Azure Cloud Shell:

```bash
az group create --name rg-actividad2-landing --location centralus
az vm create --resource-group rg-actividad2-landing --name vm-opticasdelrey \
  --image Ubuntu2404 --size Standard_D2als_v6 --admin-username azureuser \
  --generate-ssh-keys --public-ip-sku Standard \
  --public-ip-address-dns-name opticasdelrey-jr
az vm open-port --resource-group rg-actividad2-landing --name vm-opticasdelrey --port 80 --priority 1010
```

2. Conectarse por SSH e instalar Apache:

```bash
ssh azureuser@opticasdelrey-jr.centralus.cloudapp.azure.com
sudo apt-get update
sudo apt-get install -y apache2 git apache2-utils htop
```

3. Clonar el repositorio y publicar los archivos:

```bash
git clone https://github.com/JacobReynoso/OpticasDelRey-Azure-VM.git
sudo cp OpticasDelRey-Azure-VM/{index.html,styles.css,script.js} /var/www/html/
```

## Prueba de estrés

Se utilizó ApacheBench (`ab`) contra el dominio público y `htop` para observar el consumo de recursos:

```bash
ab -n 10000 -c 10 http://opticasdelrey-jr.centralus.cloudapp.azure.com/
ab -n 15000 -c 50 http://opticasdelrey-jr.centralus.cloudapp.azure.com/
```

## Autor

Jacob Emanuel Reynoso · Ingeniería en Sistemas Computacionales · Despliegue en la Nube
