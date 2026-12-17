@'
# JR Group - Web (jrgroup.com.ar)

Web de JR Group: home con dos ramas (Seguros y Prepagas), paginas de seguros con boton a WhatsApp y 10 landings de prepagas con formulario.

## Que usa
- Next.js 16 + TypeScript + Tailwind CSS 4
- GitHub: guarda el codigo
- Vercel: publica la web y maneja los DNS del dominio
- Supabase: base de datos de consultas (tabla jrgroup_leads)
- Resend: manda el aviso por mail de cada consulta
- Google Tag Manager GTM-PTGWZDQT (adentro: Google Analytics 4)

## Donde esta cada cosa
- app/ : paginas (una carpeta por prepaga, app/seguros/ para seguros)
- app/api/contacto/route.ts : recibe los formularios, guarda en Supabase y manda el mail
- components/ : partes compartidas (Header, Footer, formularios)
- data/ : datos de prepagas, seguros y contacto
- lib/ : conexion a Supabase, armado del mail, medicion
- public/img/ : imagenes
- supabase/jrgroup_leads.sql : receta de la tabla de consultas
- .env.example : lista de claves que necesita (sin valores)

## Levantarlo desde cero en una PC
1. Instalar Node.js (version 24 o mayor) desde nodejs.org y Git desde git-scm.com
2. Clonar el repositorio: git clone URL-DEL-REPOSITORIO (en GitHub: boton Code > HTTPS)
3. Entrar a la carpeta: cd jrgroup-web
4. Instalar dependencias: npm install
5. Copiar .env.example como .env.local y completar los valores (ver abajo)
6. Ver la web en la PC: npm run dev y abrir http://localhost:3000

## Base de datos (Supabase)
1. Crear cuenta y proyecto en supabase.com
2. SQL Editor > New query > pegar el contenido de supabase/jrgroup_leads.sql > Run
3. En Project Settings copiar la URL del proyecto (NEXT_PUBLIC_SUPABASE_URL) y la clave service_role o secret (SUPABASE_SERVICE_ROLE_KEY, es SECRETA)

## Avisos por mail (Resend)
1. Crear cuenta en resend.com
2. Domains > agregar el dominio desde el que se manda y cargar en el DNS los registros que pide
3. API Keys > crear una clave (RESEND_API_KEY, es SECRETA)
4. RESEND_FROM = Nombre <direccion@dominio-verificado>
5. LEADS_EMAIL = mails que reciben el aviso, separados por coma

## Publicar (Vercel)
1. vercel.com > Add New > Project > importar el repositorio de GitHub
2. Settings > Environment Variables: cargar las 5 variables de .env.example
3. Settings > Domains: agregar jrgroup.com.ar y www.jrgroup.com.ar (www redirige a jrgroup.com.ar)
4. Cada git push a main publica solo. Si no se publica: Deployments > Redeploy

## Dominio y DNS
- El dominio esta registrado en NIC Argentina a nombre del duenio.
- Hoy los DNS estan en Vercel (ns1.vercel-dns.com y ns2.vercel-dns.com).
- Registros que NO se borran: MX smtp.google.com (correo), TXT google-site-verification (Search Console), TXT google._domainkey (firma del correo), TXT SPF y TXT _dmarc.
- Si se cambia de proveedor de DNS: copiar TODOS los registros al nuevo antes de cambiar la delegacion en NIC.

## Comandos utiles
- npm run dev : ver la web en la PC
- npm run build : probar que todo compila antes de publicar
- git add . / git commit -m "mensaje" / git push : guardar y publicar cambios

## Seguridad
- .env.local NUNCA se sube a GitHub (esta bloqueado en .gitignore).
- Las claves no se pasan por WhatsApp ni por mail.
- Si el proyecto cambia de manos: crear cuentas propias, claves NUEVAS y dar de baja los accesos anteriores.
'@ | Set-Content -Path README.md -Encoding utf8