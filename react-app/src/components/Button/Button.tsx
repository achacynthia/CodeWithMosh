import styles from "./Button.module.css";
interface Props {
    children: React.ReactNode;
    onClick: () => void;
    color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
}





const Button = ({ children, onClick, color }: Props) => {
  return (
    <div>
        <button type="button" className={[styles.btn, styles['btn-primary']].join(' ') } onClick={onClick}>{children}</button>
    </div>
  )
}

export default Button