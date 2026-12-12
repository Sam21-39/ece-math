import type { Paper } from './types';

// Final written exams (MAKAUT end-semester pattern, Mathematics-I). Questions only: the answer key is kept outside this repo.
const A = { title: 'Group A (Very Short Answer Type Questions)', instructions: String.raw`Answer all questions. Each question carries 1 mark. For multiple-choice questions, write the correct option. $1 \times 10 = 10$` };
const B = { title: 'Group B (Short Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 5 marks. $5 \times 3 = 15$` };
const C = { title: 'Group C (Long Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 15 marks; marks for each part are shown in brackets. $15 \times 3 = 45$` };
const q = (marks: number) => (text: string) => ({ text, marks });
const a = q(1), b = q(5), c = q(15);

const papers: Paper[] = [
  {
    id: 'paper-1',
    title: 'Final exam 1',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`The value of $\displaystyle\int_0^{\pi/2} \sin^6 x\,dx$ is (a) $\frac{5\pi}{32}$ (b) $\frac{3\pi}{16}$ (c) $\frac{5\pi}{16}$ (d) $\frac{15\pi}{32}$`),
        a(String.raw`$\Gamma\left(\tfrac12\right)$ is equal to (a) $\pi$ (b) $\sqrt{\pi}$ (c) $1$ (d) $\frac{\pi}{2}$`),
        a(String.raw`Find the rank of the matrix $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix}$.`),
        a(String.raw`If the eigenvalues of a $3 \times 3$ matrix $A$ are $1, 2, 3$, then $|A|$ is (a) $6$ (b) $3$ (c) $1$ (d) $0$`),
        a(String.raw`If $A$ is a $3 \times 3$ matrix with $|A| = 4$, find $|\operatorname{adj} A|$.`),
        a(String.raw`If $u = \dfrac{x^3 + y^3}{x + y}$, then $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y}$ equals (a) $u$ (b) $2u$ (c) $3u$ (d) $0$`),
        a(String.raw`If $u = x^2 y$, find $\dfrac{\partial^2 u}{\partial x\,\partial y}$.`),
        a(String.raw`If $x = r\cos\theta$, $y = r\sin\theta$, then $\dfrac{\partial(x, y)}{\partial(r, \theta)}$ is (a) $r$ (b) $\frac{1}{r}$ (c) $r^2$ (d) $1$`),
        a(String.raw`Evaluate $\displaystyle\int_0^1 \int_0^2 xy\,dy\,dx$.`),
        a(String.raw`The value of $\displaystyle\int_{-a}^{a} x^3 \cos x\,dx$ is (a) $0$ (b) $2\displaystyle\int_0^a x^3\cos x\,dx$ (c) $a$ (d) $\pi$`),
      ] },
      { ...B, questions: [
        b(String.raw`Prove that $\displaystyle\int_0^{\pi/2} \log \sin x\,dx = -\frac{\pi}{2}\log 2$.`),
        b(String.raw`Find the rank of the matrix $\begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 3 & -7 \end{pmatrix}$ by reducing it to echelon form.`),
        b(String.raw`If $u = \sin^{-1}\left(\dfrac{x^2 + y^2}{x + y}\right)$, show that $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y} = \tan u$.`),
        b(String.raw`Change the order of integration and hence evaluate $\displaystyle\int_0^{\infty} \int_x^{\infty} \frac{e^{-y}}{y}\,dy\,dx$.`),
        b(String.raw`Find the eigenvalues and the corresponding eigenvectors of $A = \begin{pmatrix} 2 & 2 \\ 1 & 3 \end{pmatrix}$.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) Obtain a reduction formula for $\displaystyle\int \sin^n x\,dx$ ($n \ge 2$) and hence evaluate $\displaystyle\int_0^{\pi/2} \sin^n x\,dx$ for even and odd $n$. [8] (b) Using Beta and Gamma functions, evaluate $\displaystyle\int_0^{\pi/2} \sin^5\theta \cos^4\theta\,d\theta$. [7]`),
        c(String.raw`(a) Test the consistency of the system $x + y + z = 6$, $x - y + 2z = 5$, $3x + y + z = 8$ by the rank method and solve it if consistent. [7] (b) Verify the Cayley–Hamilton theorem for $A = \begin{pmatrix} 2 & -1 & 1 \\ -1 & 2 & -1 \\ 1 & -1 & 2 \end{pmatrix}$ and hence find $A^{-1}$. [8]`),
        c(String.raw`(a) If $u = f(x - y,\, y - z,\, z - x)$, show that $\dfrac{\partial u}{\partial x} + \dfrac{\partial u}{\partial y} + \dfrac{\partial u}{\partial z} = 0$. [7] (b) If $x + y + z = u$, $y + z = uv$ and $z = uvw$, find $\dfrac{\partial(x, y, z)}{\partial(u, v, w)}$. [8]`),
        c(String.raw`(a) By changing to polar coordinates, evaluate $\displaystyle\int_0^a \int_0^{\sqrt{a^2 - x^2}} (x^2 + y^2)\,dy\,dx$. [7] (b) Change the order of integration in $\displaystyle\int_0^1 \int_{x^2}^{2 - x} xy\,dy\,dx$ and hence evaluate it. [8]`),
        c(String.raw`(a) Find the eigenvalues and the corresponding eigenvectors of $A = \begin{pmatrix} 1 & 1 & 3 \\ 1 & 5 & 1 \\ 3 & 1 & 1 \end{pmatrix}$. [8] (b) If $u = \log(x^3 + y^3 + z^3 - 3xyz)$, show that $\dfrac{\partial u}{\partial x} + \dfrac{\partial u}{\partial y} + \dfrac{\partial u}{\partial z} = \dfrac{3}{x + y + z}$ and $\left(\dfrac{\partial}{\partial x} + \dfrac{\partial}{\partial y} + \dfrac{\partial}{\partial z}\right)^2 u = -\dfrac{9}{(x + y + z)^2}$. [7]`),
      ] },
    ],
  },
  {
    id: 'paper-2',
    title: 'Final exam 2',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`The value of $\displaystyle\int_0^{\pi/2} \cos^5 x\,dx$ is (a) $\frac{8}{15}$ (b) $\frac{4}{15}$ (c) $\frac{16}{15}$ (d) $\frac{2}{5}$`),
        a(String.raw`Evaluate $\Gamma\left(\tfrac72\right)$.`),
        a(String.raw`For $m, n > 0$, $B(m, n)$ is equal to (a) $\dfrac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$ (b) $\dfrac{\Gamma(m+n)}{\Gamma(m)\Gamma(n)}$ (c) $\Gamma(m)\Gamma(n)$ (d) $\Gamma(m) + \Gamma(n)$`),
        a(String.raw`Evaluate $\displaystyle\int_0^{\pi/2} \int_0^{a} r\,dr\,d\theta$.`),
        a(String.raw`If a $3 \times 3$ matrix $A$ has rank $2$, then $|A|$ is (a) $0$ (b) $1$ (c) $2$ (d) cannot be determined`),
        a(String.raw`Write down the eigenvalues of $\begin{pmatrix} 3 & 0 & 0 \\ 5 & 4 & 0 \\ 1 & 2 & 6 \end{pmatrix}$.`),
        a(String.raw`A system $AX = B$ of 3 equations in 3 unknowns has $\operatorname{rank}(A) = \operatorname{rank}[A \mid B] = 2$. The system has (a) a unique solution (b) infinitely many solutions (c) no solution (d) only the trivial solution`),
        a(String.raw`If $u = e^{xy}$, find $\dfrac{\partial^2 u}{\partial x^2}$.`),
        a(String.raw`The degree of the homogeneous function $f(x, y) = \dfrac{x^{1/3} + y^{1/3}}{x^{1/2} + y^{1/2}}$ is (a) $\frac16$ (b) $-\frac16$ (c) $\frac56$ (d) $0$`),
        a(String.raw`If $x = u + v$, $y = u - v$, find $\dfrac{\partial(x, y)}{\partial(u, v)}$.`),
      ] },
      { ...B, questions: [
        b(String.raw`Evaluate $\displaystyle\int_0^{\pi} \frac{x \sin x}{1 + \cos^2 x}\,dx$.`),
        b(String.raw`Find the inverse of $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 5 \\ 3 & 5 & 6 \end{pmatrix}$ by elementary row operations (Gauss–Jordan method).`),
        b(String.raw`If $z = f(x, y)$ where $x = r\cos\theta$, $y = r\sin\theta$, show that $\left(\dfrac{\partial z}{\partial x}\right)^2 + \left(\dfrac{\partial z}{\partial y}\right)^2 = \left(\dfrac{\partial z}{\partial r}\right)^2 + \dfrac{1}{r^2}\left(\dfrac{\partial z}{\partial \theta}\right)^2$.`),
        b(String.raw`Evaluate $\displaystyle\iint_R xy\,dx\,dy$, where $R$ is the region in the positive quadrant bounded by the circle $x^2 + y^2 = a^2$.`),
        b(String.raw`Prove that $B(m, n) = B(m + 1, n) + B(m, n + 1)$ for $m, n > 0$.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) If $I_n = \displaystyle\int_0^{\pi/4} \tan^n x\,dx$, show that $I_n + I_{n-2} = \dfrac{1}{n - 1}$ ($n \ge 2$) and hence evaluate $I_5$. [8] (b) Using Beta and Gamma functions, evaluate (i) $\displaystyle\int_0^{\infty} x^4 e^{-x^2}\,dx$ and (ii) $\displaystyle\int_0^1 x^5 (1 - x^3)^{10}\,dx$. [7]`),
        c(String.raw`(a) Find the values of $\lambda$ and $\mu$ for which the system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \lambda z = \mu$ has (i) no solution, (ii) a unique solution, (iii) infinitely many solutions. [8] (b) Find the eigenvalues and the corresponding eigenvectors of $A = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}$. [7]`),
        c(String.raw`(a) If $u = \tan^{-1}\left(\dfrac{x^3 + y^3}{x - y}\right)$, show that $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y} = \sin 2u$ and $x^2\dfrac{\partial^2 u}{\partial x^2} + 2xy\dfrac{\partial^2 u}{\partial x\,\partial y} + y^2\dfrac{\partial^2 u}{\partial y^2} = \sin 4u - \sin 2u$. [8] (b) If $u = x^2 - y^2$, $v = 2xy$ and $x = r\cos\theta$, $y = r\sin\theta$, find $\dfrac{\partial(u, v)}{\partial(r, \theta)}$. [7]`),
        c(String.raw`(a) Change the order of integration in $\displaystyle\int_0^{4a} \int_{x^2/4a}^{2\sqrt{ax}} dy\,dx$ and hence evaluate it. [7] (b) Evaluate $\displaystyle\iint r^3\,dr\,d\theta$ over the area included between the circles $r = 2\sin\theta$ and $r = 4\sin\theta$. [8]`),
        c(String.raw`(a) State the Cayley–Hamilton theorem. Using it, find $A^{-1}$ for $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & -1 & 4 \\ 3 & 1 & -1 \end{pmatrix}$. [8] (b) Find the rank of $\begin{pmatrix} 1 & 2 & 3 & 0 \\ 2 & 4 & 3 & 2 \\ 3 & 2 & 1 & 3 \\ 6 & 8 & 7 & 5 \end{pmatrix}$. [7]`),
      ] },
    ],
  },
  {
    id: 'paper-3',
    title: 'Final exam 3',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`$\displaystyle\int_0^{2a} f(x)\,dx = 2\int_0^a f(x)\,dx$ holds if (a) $f(2a - x) = f(x)$ (b) $f(2a - x) = -f(x)$ (c) $f(-x) = f(x)$ (d) $f(-x) = -f(x)$`),
        a(String.raw`Evaluate $\displaystyle\int_0^{\pi/2} \sin^4 x \cos^2 x\,dx$.`),
        a(String.raw`For a positive integer $n$, $\Gamma(n + 1)$ equals (a) $n!$ (b) $(n - 1)!$ (c) $(n + 1)!$ (d) $n$`),
        a(String.raw`Evaluate $\displaystyle\int_0^1 \int_0^x (x + y)\,dy\,dx$.`),
        a(String.raw`If $\lambda$ is an eigenvalue of a non-singular matrix $A$, then an eigenvalue of $A^{-1}$ is (a) $\lambda$ (b) $\frac{1}{\lambda}$ (c) $\lambda^2$ (d) $-\lambda$`),
        a(String.raw`Find $k$ so that the matrix $\begin{pmatrix} 1 & 2 \\ 3 & k \end{pmatrix}$ has rank $1$.`),
        a(String.raw`The characteristic equation of $\begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$ is (a) $\lambda^2 - 4\lambda + 3 = 0$ (b) $\lambda^2 + 4\lambda + 3 = 0$ (c) $\lambda^2 - 3\lambda + 4 = 0$ (d) $\lambda^2 - 4\lambda - 3 = 0$`),
        a(String.raw`If $z = x^2 + y^2$ with $x = t$, $y = t^2$, find $\dfrac{dz}{dt}$.`),
        a(String.raw`If $J = \dfrac{\partial(u, v)}{\partial(x, y)}$ and $J' = \dfrac{\partial(x, y)}{\partial(u, v)}$, then $JJ'$ is (a) $0$ (b) $1$ (c) $-1$ (d) $J^2$`),
        a(String.raw`If $u = \dfrac{x}{y} + \dfrac{y}{x}$, find $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y}$.`),
      ] },
      { ...B, questions: [
        b(String.raw`Prove that $\displaystyle\int_0^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx = \frac{\pi}{4}$.`),
        b(String.raw`Show that the system $x + 2y - z = 3$, $3x - y + 2z = 1$, $2x - 2y + 3z = 2$, $x - y + z = -1$ is consistent and solve it.`),
        b(String.raw`If $u = f(r)$ where $r^2 = x^2 + y^2 + z^2$, show that $\dfrac{\partial^2 u}{\partial x^2} + \dfrac{\partial^2 u}{\partial y^2} + \dfrac{\partial^2 u}{\partial z^2} = f''(r) + \dfrac{2}{r} f'(r)$.`),
        b(String.raw`By changing to polar coordinates, evaluate $\displaystyle\int_0^{\infty} \int_0^{\infty} e^{-(x^2 + y^2)}\,dx\,dy$ and hence deduce the value of $\displaystyle\int_0^{\infty} e^{-x^2}\,dx$.`),
        b(String.raw`Verify the Cayley–Hamilton theorem for $A = \begin{pmatrix} 1 & 4 \\ 2 & 3 \end{pmatrix}$ and hence find $A^{-1}$.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) If $I_n = \displaystyle\int_0^{\pi/2} x^n \sin x\,dx$ ($n \ge 2$), show that $I_n = n\left(\dfrac{\pi}{2}\right)^{n-1} - n(n - 1) I_{n-2}$ and hence evaluate $I_4$. [8] (b) Prove that $\Gamma\left(\tfrac12\right) = \sqrt{\pi}$ and hence evaluate $\displaystyle\int_0^{\infty} \sqrt{x}\, e^{-x^3}\,dx$. [7]`),
        c(String.raw`(a) Find the rank of $\begin{pmatrix} 2 & 3 & -1 & -1 \\ 1 & -1 & -2 & -4 \\ 3 & 1 & 3 & -2 \\ 6 & 3 & 0 & -7 \end{pmatrix}$. [7] (b) Find the eigenvalues and the corresponding eigenvectors of $A = \begin{pmatrix} 6 & -2 & 2 \\ -2 & 3 & -1 \\ 2 & -1 & 3 \end{pmatrix}$. [8]`),
        c(String.raw`(a) If $V = f(2x - 3y,\, 3y - 4z,\, 4z - 2x)$, prove that $\dfrac12\dfrac{\partial V}{\partial x} + \dfrac13\dfrac{\partial V}{\partial y} + \dfrac14\dfrac{\partial V}{\partial z} = 0$. [7] (b) If $y_1 = \dfrac{x_2 x_3}{x_1}$, $y_2 = \dfrac{x_3 x_1}{x_2}$, $y_3 = \dfrac{x_1 x_2}{x_3}$, find $\dfrac{\partial(y_1, y_2, y_3)}{\partial(x_1, x_2, x_3)}$. [8]`),
        c(String.raw`(a) Evaluate $\displaystyle\iint_R xy(x + y)\,dx\,dy$, where $R$ is the region bounded by $y = x^2$ and $y = x$. [7] (b) By changing the order of integration, evaluate $\displaystyle\int_0^{\infty} \int_0^{x} x\, e^{-x^2/y}\,dy\,dx$. [8]`),
        c(String.raw`(a) Find $A^{-1}$ for $A = \begin{pmatrix} 2 & -1 & 3 \\ 1 & 1 & 1 \\ 1 & -1 & 1 \end{pmatrix}$ and hence solve $2x - y + 3z = 9$, $x + y + z = 6$, $x - y + z = 2$. [7] (b) If $u = \sin^{-1}\left(\dfrac{x + y}{\sqrt{x} + \sqrt{y}}\right)$, show that $x\dfrac{\partial u}{\partial x} + y\dfrac{\partial u}{\partial y} = \dfrac12\tan u$ and $x^2\dfrac{\partial^2 u}{\partial x^2} + 2xy\dfrac{\partial^2 u}{\partial x\,\partial y} + y^2\dfrac{\partial^2 u}{\partial y^2} = -\dfrac{\sin u \cos 2u}{4\cos^3 u}$. [8]`),
      ] },
    ],
  },
];

export default papers;
