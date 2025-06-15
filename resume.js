%
% Academic CV LaTeX Template
% Author: Dubasi Pavan Kumar
%

\documentclass[a4paper,11pt]{article}

% Package imports
\usepackage{latexsym}
\usepackage{xcolor}
\usepackage{float}
\usepackage{ragged2e}
\usepackage[empty]{fullpage}
\usepackage{wrapfig}
\usepackage{lipsum}
\usepackage{tabularx}
\usepackage{titlesec}
\usepackage{geometry}
\usepackage{marvosym}
\usepackage{verbatim}
\usepackage{enumitem}
\usepackage{fancyhdr}
\usepackage{multicol}
\usepackage{graphicx}
\usepackage{cfr-lm}
\usepackage[T1]{fontenc}
\usepackage{fontawesome5}

% Color definitions
\definecolor{darkblue}{RGB}{0,0,139}
\definecolor{Cyan}{RGB}{0,139,139}  % Added Cyan color

% Page layout
\setlength{\multicolsep}{0pt} 
\pagestyle{fancy}
\fancyhf{}
\fancyfoot{}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}
\geometry{left=1.4cm, top=0.8cm, right=1.2cm, bottom=1cm}
\setlength{\footskip}{5pt}

% Hyperlink setup
\usepackage[hidelinks]{hyperref}
\hypersetup{
    colorlinks=true,
    linkcolor=darkblue,
    filecolor=darkblue,
    urlcolor=darkblue,
}

% Custom box settings
\usepackage[most]{tcolorbox}
\tcbset{
    frame code={},
    center title,
    left=0pt,
    right=0pt,
    top=0pt,
    bottom=0pt,
    colback=gray!20,
    colframe=white,
    width=\dimexpr\textwidth\relax,
    enlarge left by=-2mm,
    boxsep=4pt,
    arc=0pt,outer arc=0pt,
}

% URL style
\urlstyle{same}

% Text alignment
\raggedright
\setlength{\tabcolsep}{0in}

% Section formatting
\titleformat{\section}{
  \vspace{-4pt}\scshape\raggedright\large
}{}{0em}{}[\color{black}\titlerule \vspace{-7pt}]

% Custom commands
\newcommand{\resumeItem}[2]{
  \item{
    \textbf{#1}{\hspace{0.5mm}#2 \vspace{-0.5mm}}
  }
}

\newcommand{\resumePOR}[3]{
\vspace{0.5mm}\item
    \begin{tabular*}{0.97\textwidth}[t]{l@{\extracolsep{\fill}}r}
        \textbf{#1}\hspace{0.3mm}#2 & \textit{\small{#3}} 
    \end{tabular*}
    \vspace{-2mm}
}

\newcommand{\resumeSubheading}[4]{
\vspace{0.5mm}\item
    \begin{tabular*}{0.98\textwidth}[t]{l@{\extracolsep{\fill}}r}
        \textbf{#1} & \textit{\footnotesize{#4}} \\
        \textit{\footnotesize{#3}} &  \footnotesize{#2}\\
    \end{tabular*}
    \vspace{-2.4mm}
}

\newcommand{\resumeProject}[4]{
\vspace{0.5mm}\item
    \begin{tabular*}{0.98\textwidth}[t]{l@{\extracolsep{\fill}}r}
        \textbf{#1} & \textit{\footnotesize{#3}} \\
        \footnotesize{\textit{#2}} & \footnotesize{#4}
    \end{tabular*}
    \vspace{-2.4mm}
}

\newcommand{\resumeSubItem}[2]{\resumeItem{#1}{#2}\vspace{-4pt}}

\renewcommand{\labelitemi}{$\vcenter{\hbox{\tiny$\bullet$}}$}
\renewcommand{\labelitemii}{$\vcenter{\hbox{\tiny$\circ$}}$}

\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=*,labelsep=1mm]}
\newcommand{\resumeHeadingSkillStart}{\begin{itemize}[leftmargin=*,itemsep=1.7mm, rightmargin=2ex]}
\newcommand{\resumeItemListStart}{\begin{itemize}[leftmargin=*,labelsep=1mm,itemsep=0.5mm]}

\newcommand{\resumeSubHeadingListEnd}{\end{itemize}\vspace{2mm}}
\newcommand{\resumeHeadingSkillEnd}{\end{itemize}\vspace{-2mm}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-2mm}}
\newcommand{\cvsection}[1]{%
\vspace{2mm}
\begin{tcolorbox}
    \textbf{\large #1}
\end{tcolorbox}
    \vspace{-4mm}
}

\newcolumntype{L}{>{\raggedright\arraybackslash}X}%
\newcolumntype{R}{>{\raggedleft\arraybackslash}X}%
\newcolumntype{C}{>{\centering\arraybackslash}X}%

% Commands for icon sizing and positioning
\newcommand{\socialicon}[1]{\raisebox{-0.05em}{\resizebox{!}{1em}{#1}}}
\newcommand{\ieeeicon}[1]{\raisebox{-0.3em}{\resizebox{!}{1.3em}{#1}}}

% Font options
\newcommand{\headerfonti}{\fontfamily{phv}\selectfont}
\newcommand{\headerfontii}{\fontfamily{ptm}\selectfont}
\newcommand{\headerfontiii}{\fontfamily{ppl}\selectfont}
\newcommand{\headerfontiv}{\fontfamily{pbk}\selectfont}
\newcommand{\headerfontv}{\fontfamily{pag}\selectfont}
\newcommand{\headerfontvi}{\fontfamily{cmss}\selectfont}
\newcommand{\headerfontvii}{\fontfamily{qhv}\selectfont}
\newcommand{\headerfontviii}{\fontfamily{qpl}\selectfont}
\newcommand{\headerfontix}{\fontfamily{qtm}\selectfont}
\newcommand{\headerfontx}{\fontfamily{bch}\selectfont}

\begin{document}
\headerfontiii

% Header
\begin{center}
    {\Huge\textbf{Nikita Singh}}
\end{center}
\vspace{-6mm}

\begin{center}
    \small{
     \href{tel:7521023777}{7521023777} | \href{mailto:nikitasingh222001@gmail.com}{nikitasingh222001@gmail.com} | 
    \href{https://www.linkedin.com/in/nikita-singh-393a442b5}{Nikitawebsite.com}
    }
\end{center}
\vspace{-6mm}

\begin{center}
    \small{
    \socialicon{\faLinkedin} \href{https://www.linkedin.com/in/nikita-singh-393a442b5/}{Linkedin} | 
    \socialicon{\faGithub} \href{https://github.com/NikitaSingh1102}{Github}
    }
\end{center}
\vspace{-6mm}
\begin{center}
    \small{Ramgarh, Chunar, Mirzapur, U.P}
\end{center}

\vspace{-4mm}

\section{\color{Cyan}{Objective}}
\vspace{1mm}
\small{
I'm Nikita, a highly motivated and detail-oriented third-year B.Tech (IT) student at Veer Bahadur Singh Purvanchal University, Jaunpur, with a passion for frontend development and a strong foundation in the MERN stack. Skilled in building dynamic and responsive web applications, designing sleek user interfaces using HTML, CSS, JavaScript, Bootstrap, and Tailwind CSS, and integrating REST APIs to enhance functionality. Proficient in development tools such as Postman, Figma, Git, and GitHub, with a continuous drive to improve problem-solving abilities in JavaScript. Enthusiastic about collaborating on innovative projects, learning new technologies, and contributing to meaningful web experiences.
}
\vspace{-2mm}

\section{\color{Cyan}{Education}}
\vspace{-0.4mm}
\resumeSubHeadingListStart

\resumeSubheading
{Veer Bahadur Singh Purvanchal University}
{Jaunpur, U.P}
{Information Technology}{2022 - 2026}
\resumeItemListStart
\item Appearing
\resumeItemListEnd

\resumeSubheading
{Kachhawa Christian School, CBSE Board}{}
{Pre-University Education}{2021}
\resumeItemListStart
\item Percentage: 75\%
\resumeItemListEnd

\resumeSubheading
{Kachhawa Christian School, CBSE Board}{}
{Secondary Education}{2019}
\resumeItemListStart
\item Percentage: 69\%
\resumeItemListEnd

\resumeSubHeadingListEnd
\vspace{-6mm}

\section{\color{Cyan}{Skills}}
\vspace{-0.4mm}
\resumeHeadingSkillStart
  \resumeSubItem{Front-End Development:}
    {HTML, CSS, React.js, Tailwind CSS, Material-UI}
  \resumeSubItem{Back-End Development:}
    {Node.js, Express.js, REST API}
  \resumeSubItem{Database Systems:}
    {MongoDB}
  \resumeSubItem{Developer Tools:}
    {Git, GitHub}
  \resumeSubItem{Other Skills:}
    {Bootstrap, React Query, Next.js}
  \resumeSubItem{Soft Skills:}
    {Teamwork, Communication, Problem-Solving, Time Management}
  \resumeSubItem{Languages:}
    {Hindi, English}
\resumeHeadingSkillEnd

\section{\color{Cyan}{Projects}}
\vspace{-0.4mm}
\resumeSubHeadingListStart

\resumeProject
  {Razopay Clone}
  {Tools: [ React, CSS, JavaScript]}
  {2025}
  {[\href{https://websitere.netlify.app/}{\textcolor{darkblue}{\faIcon{globe}}}]}
\resumeItemListStart
  \item Engineered a responsive, mobile-first Razorpay Clone using React, CSS, Bootstrap, and JavaScript, opti
mizing online shopping experiences and ensuring cross-browser compatibility.
  \item Designed and implemented an intuitive UI/UX featuring dynamic product listings, real-time content up
dates, and robust shopping cart functionality to significantly boost user engagement.
  \item Leveraged Bootstrap’s grid system and modern responsive design techniques to deliver a seamless, device
agnostic user experience.

\resumeItemListEnd

\resumeProject
  {CRUD Application}
  {Tools: [MERN, Bootstrap]}
  {2024}
  {[\href{https://userlist-ujuq.onrender.com}{\textcolor{darkblue}{\faIcon{globe}}}]}
\resumeItemListStart
  \item Developed a MERN stack CRUD application with Bootstrap for a modern UI.
  \item Implemented RESTful APIs using Express.js to manage database operations.
  \item Designed a responsive UI using Bootstrap to ensure accessibility.
  \item Deployed frontend on Vercel and backend on Render for smooth deployment.
\resumeItemListEnd

\resumeProject
  {Travel-Destination}
  {Tools: [HTML, CSS, JavaScript]}
  {2023}
  {[\href{https://travel-destination-page.netlify.app/}{\textcolor{darkblue}{\faIcon{globe}}}]}
\resumeItemListStart
  \item Designed and developed a responsive travel website showcasing top tourist destinations.
  \item Implemented dynamic content filtering using JavaScript for location-based searches.
  \item Created interactive cards with hover effects to enhance visual engagement.
  \item Used CSS Flexbox and Grid to ensure seamless layout across desktop and mobile devices.
  \item Added smooth scrolling, transitions, and animations for a modern user experience.
\resumeItemListEnd

\resumeSubHeadingListEnd

\section{\color{Cyan}{Certificates \& Achievements}}
\vspace{-0.4mm}
\resumeHeadingSkillStart
 \resumeSubItem{Data Structures and Algorithms Certification:}
    {FreeCodeCamp}
 \resumeSubItem{Open Source Contribution:}
    {Hacktoberfest}
 \resumeSubItem{C++ Course:}
    {Scaler Academy}
\resumeHeadingSkillEnd

\end{document}
