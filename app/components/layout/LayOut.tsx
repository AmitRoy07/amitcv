import styles from './LayOut.module.scss';
import Header from '../common/header/Header';
import Footer from '../common/footer/Footer';
import { ReactNode } from 'react';

interface LayoutInterface {
    children: ReactNode;
}

export const LayOut = ({ children }: LayoutInterface) => {
    return (
        <>
            <Header />
            <main className={styles.main_body}>{children}</main>
            <Footer />
        </>
    );
};
