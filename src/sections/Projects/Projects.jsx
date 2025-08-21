import styles from './ProjectsStyles.module.css';
import bahandaanLogo from '../../assets/bahandaanLogo.jpg'
import barrioLogo from '../../assets/barrioLogo.jpg'
import arkitemaLogo from '../../assets/arkitemaLogo.png'
import agfLogo from '../../assets/agfLogo.png'
import ProjectCard from '../../common/ProjectCard'

function Projects() {
  return (
    <section id='projects' className={styles.container}>
        <h1 className="sectionTitle">Projects</h1>
        <div className={styles.projectsContainer}>
           <ProjectCard 
            src={barrioLogo} 
            link="https://app.flutterflow.io/project/barrio-capstone-o157ck" 
            h3={"Barrio"} 
            p={"Multi-Platform Information Management System "}/> 
            <ProjectCard 
            src={arkitemaLogo} 
            link="https://app.flutterflow.io/project/arkitema-construction-inc-j2ggrn" 
            h3={"Arkitema Accounting System "} 
            p={"Accounting System"}/>
            <ProjectCard 
            src={agfLogo} 
            link="https://app.flutterflow.io/project/arkitema-electric-bill-luk48j" 
            h3={"AGF Leasing Utilities System"} 
            p={"Water & Electricity Bill Utilities System"}/>
            <ProjectCard 
            src={bahandaanLogo} 
            link="https://app.flutterflow.io/project/b-a-h-andaan-96g4ov" 
            h3={"BAHAndaan"} 
            p={"Flood Awareness Application"}/>
        </div> 
    </section>
  )
}

export default Projects