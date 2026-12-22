import CourseHeader from "../../../header/CourseHeader.component";
import { MathText } from "../../../Math/MathRenderer";

export function AlgebraTheory() {
  return (
    <div className='space-y-7'>
      <CourseHeader
        eyebrow='Quando a matemática ganha letras'
        title='Monômios e polinômios'
        description='Na álgebra, as letras representam números que podem variar. Aprender a
          organizar e calcular essas expressões torna a matemática mais clara.'
        bgClass='bg-gradient-to-br from-orange-950 via-orange-900 to-slate-900'
        stats={[
          { value: "6", label: "regras essenciais" },
          { value: "100", label: "exercícios" },
          { value: "✓", label: "foco na lógica" },
          { value: "🧩", label: "blocos visuais" },
        ]}
      />

      <div className='tip rounded-2xl p-5'>
        <b>Regra absoluta:</b> na adição e subtração, junte apenas termos
        semelhantes. Na multiplicação, combine os coeficientes e some os
        expoentes das letras iguais.
      </div>
      <div className='grid lg:grid-cols-2 gap-6'>
        <article className='bg-white rounded-2xl border p-6'>
          <h2 className='text-xl font-black'>1. Anatomia de um monômio</h2>
          <p className='mt-3 text-slate-600'>
            Monômio é um termo único, formado por números e letras multiplicados
            entre si, sem sinais de soma ou subtração no meio.
          </p>
          <div className='paper rounded-xl p-5 mt-4 text-center'>
            <MathText>{"\\[-5x^2y\\]"}</MathText>
            <p className='text-sm text-slate-600 mt-2'>
              −5 é o coeficiente; x²y é a parte literal; grau total 3.
            </p>
          </div>
        </article>
        <article className='bg-white rounded-2xl border p-6'>
          <h2 className='text-xl font-black'>2. Termos semelhantes</h2>
          <p className='mt-3 text-slate-600'>
            Termos são semelhantes quando têm exatamente as mesmas letras
            elevadas aos mesmos expoentes. Some ou subtraia apenas os
            coeficientes.
          </p>
          <div className='paper rounded-xl p-5 mt-4 text-center'>
            <MathText>{"\\[3x^2+5x^2=8x^2\\]"}</MathText>
            <p className='text-sm text-slate-600 mt-2'>
              3x² e 5x² são semelhantes; x² e x não são.
            </p>
          </div>
        </article>
      </div>
      <div className='grid lg:grid-cols-2 gap-6'>
        <article className='bg-white rounded-2xl border p-6'>
          <h2 className='text-xl font-black'>
            3. Soma e subtração de polinômios
          </h2>
          <p className='mt-3 text-slate-600'>
            Retire os parênteses respeitando os sinais e agrupe os termos
            semelhantes.
          </p>
          <div className='space-y-3 mt-4'>
            <div className='step' data-step='1'>
              <MathText>{"\\((3x^2+2x-1)+(x^2-5x+4)\\)"}</MathText>
            </div>
            <div className='step' data-step='2'>
              Agrupe cada tipo de termo: (3x² + x²) + (2x − 5x) + (−1 + 4).
            </div>
            <div className='success p-4 rounded-xl'>
              <MathText>{"\\[4x^2-3x+3\\]"}</MathText>
            </div>
          </div>
        </article>
        <article className='bg-white rounded-2xl border p-6'>
          <h2 className='text-xl font-black'>4. Multiplicação de monômios</h2>
          <p className='mt-3 text-slate-600'>
            Multiplique os coeficientes. Para a mesma base literal, some os
            expoentes.
          </p>
          <div className='paper p-5 mt-4 text-center'>
            <MathText>{"\\[(2x^2y)(-3xy^3)=-6x^3y^4\\]"}</MathText>
          </div>
        </article>
      </div>
      <section className='bg-white rounded-2xl border p-6'>
        <h2 className='text-2xl font-black'>5. Propriedade distributiva</h2>
        <p className='mt-3 text-slate-600'>
          O fator de fora multiplica todos os termos dentro dos parênteses.
        </p>
        <div className='paper rounded-xl p-5 mt-4 text-center space-y-2'>
          <MathText>
            {"\\[3x(2x^2-4x+5)=3x\cdot2x^2-3x\cdot4x+3x\cdot5\\]"}
          </MathText>
          <MathText>{"\\[=6x^3-12x^2+15x\\]"}</MathText>
        </div>
      </section>
      <section className='bg-white rounded-2xl border p-6'>
        <h2 className='text-2xl font-black'>
          6. Divisão de polinômio por monômio
        </h2>
        <p className='mt-3 text-slate-600'>
          Divida cada termo do polinômio pelo monômio. Subtraia expoentes das
          bases iguais e simplifique os coeficientes.
        </p>
        <div className='paper rounded-xl p-5 mt-4 text-center'>
          <MathText>{"\\[\\frac{12x^3-6x^2+18x}{3x}=4x^2-2x+6\\]"}</MathText>
        </div>
      </section>
    </div>
  );
}
