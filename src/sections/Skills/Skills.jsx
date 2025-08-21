import styles from './SkillsStyles.module.css';
import light from '../../assets/checkmark-light.svg'
import dark from '../../assets/checkmark-dark.svg'
import SkillList from '../../common/SkillList';
import { useTheme } from '../../common/ThemeContext'

function Skills() {
  const { theme, toggleTheme } = useTheme();
  const checkMarkIcon = theme === 'light' ? light : dark;

  return (
    <section id="skills" className={styles.container}>
      <h1 className="sectionTitle">Skills</h1>

      {/* Programming Languages */}
      <h3 className={styles.categoryTitle}>Programming Languages</h3>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="Java" />
        <SkillList src={checkMarkIcon} skill="C#" />
        <SkillList src={checkMarkIcon} skill="Dart" />
        <SkillList src={checkMarkIcon} skill="Python" />
        <SkillList src={checkMarkIcon} skill="PHP" />
        <SkillList src={checkMarkIcon} skill="JavaScript" />
      </div>

      <hr />

      {/* Web Development */}
      <h3 className={styles.categoryTitle}>Web Development</h3>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="Laravel" />
        <SkillList src={checkMarkIcon} skill="React.js" />
        <SkillList src={checkMarkIcon} skill="Django" />
      </div>

      <hr />

      {/* Mobile Development */}
      <h3 className={styles.categoryTitle}>Mobile Development</h3>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="Flutter" />
        <SkillList src={checkMarkIcon} skill="FlutterFlow" />
      </div>

      <hr />

      {/* Database Management */}
      <h3 className={styles.categoryTitle}>Database Management</h3>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="MySQL" />
        <SkillList src={checkMarkIcon} skill="Firebase" />
      </div>

      <hr />

      {/* Version Control & Collaboration */}
      <h3 className={styles.categoryTitle}>Version Control & Collaboration</h3>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="Git" />
        <SkillList src={checkMarkIcon} skill="Jira" />
        <SkillList src={checkMarkIcon} skill="Slack" />
        <SkillList src={checkMarkIcon} skill="DigitalOcean" />
      </div>

       {/* Cloud & Deployment */}
      <h3 className={styles.categoryTitle}>Cloud & Deployment</h3>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="DigitalOcean" />
      </div>
    </section>
  );
}


export default Skills