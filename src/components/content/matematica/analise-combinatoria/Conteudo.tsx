import CourseHeader from "../../../header/CourseHeader.component";
import { MathRenderer } from "../../../Math/MathRenderer";
export function CombinatoricsTheory() {
  return (
    <div className='space-y-7'>
      <CourseHeader
        eyebrow='Contagem organizada'
        title='A arte de contar'
        description='Análise combinatória conta possibilidades sem precisar listar uma a
          uma. A pergunta principal é: a ordem dos elementos escolhidos faz
          diferença?'
        bgClass='bg-gradient-to-br from-orange-950 via-orange-900 to-slate-900'
        stats={[
          { value: "!", label: "fatoriais" },
          { value: "PFC", label: "etapas" },
          { value: "A", label: "ordem importa" },
          { value: "C", label: "ordem não importa" },
        ]}
      />

      <article className='bg-white rounded-2xl border p-6'>
        <h2 className='text-xl font-black'>O fatorial (n!)</h2>
        <p className='mt-3 text-slate-600'>
          O fatorial de n é o produto dos inteiros positivos até n. Por
          convenção, 0! = 1.
        </p>
        <div className='paper p-4 rounded-xl text-center mt-4'>
          <MathRenderer
            display
            expression={String.raw`n!=n(n-1)(n-2)\cdots2\cdot1`}
          />
        </div>
      </article>
      <article className='bg-white rounded-2xl border p-6'>
        <h2 className='text-xl font-black'>
          Princípio Fundamental da Contagem
        </h2>
        <p className='mt-3 text-slate-600'>
          Quando uma escolha acontece em etapas independentes, multiplique o
          número de opções de cada etapa. Se escolhemos uma blusa entre 3 e uma
          calça entre 2, há 3·2 = 6 combinações de roupa.
        </p>
        <div className='paper p-4 rounded-xl text-center mt-4'>
          <MathRenderer
            display
            expression={String.raw`N=n_1\cdot n_2\cdot\ldots\cdot n_k`}
          />
        </div>
      </article>
      <div className='grid lg:grid-cols-2 gap-6'>
        <article className='bg-white rounded-2xl border p-6'>
          <h2 className='text-xl font-black'>Permutação</h2>
          <p className='mt-3 text-slate-600'>
            Use quando todos os elementos são organizados e a ordem importa. Em
            permutações com repetição, divida pelo fatorial de cada grupo de
            elementos iguais.
          </p>
          <div className='paper p-4 rounded-xl text-center mt-4 space-y-2'>
            <MathRenderer display expression={String.raw`P_n=n!`} />
            <MathRenderer
              display
              expression={String.raw`P_n^{(a,b,\ldots)}=\frac{n!}{a!b!\cdots}`}
            />
          </div>
          <p className='text-sm text-slate-500 mt-3'>
            Em uma mesa circular, rotações equivalentes contam como uma
            organização: (n−1)!.
          </p>
        </article>
        <article className='bg-white rounded-2xl border p-6'>
          <h2 className='text-xl font-black'>Arranjo ou combinação?</h2>
          <p className='mt-3 text-slate-600'>
            Se cargos, posições ou pódios diferenciam a ordem, use arranjo. Se
            só importa quais elementos foram escolhidos, use combinação.
          </p>
          <div className='grid gap-3 mt-4'>
            <div className='bg-rose-50 text-rose-900 rounded-xl p-4'>
              <b>A ordem importa — arranjo</b>
              <MathRenderer
                display
                expression={String.raw`A_{n,p}=\frac{n!}{(n-p)!}`}
              />
            </div>
            <div className='bg-emerald-50 text-emerald-900 rounded-xl p-4'>
              <b>A ordem não importa — combinação</b>
              <MathRenderer
                display
                expression={String.raw`C_{n,p}=\binom{n}{p}=\frac{n!}{p!(n-p)!}`}
              />
            </div>
          </div>
        </article>
      </div>
      <div className='tip rounded-2xl p-5'>
        <b>Checklist:</b> identifique as etapas; verifique se há repetição;
        pergunte se trocar a ordem cria um resultado diferente; só então escolha
        a fórmula.
      </div>
    </div>
  );
}
