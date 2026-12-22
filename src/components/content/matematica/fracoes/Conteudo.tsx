import CourseHeader from "../../../header/CourseHeader.component";
import { MathText } from "../../../Math/MathRenderer";
import { MiniFractionVisual } from "../../../Math/MiniFractionVisual";

export function FractionTheory() {
  return (
    <>
      <section id='sec-teoria' className='space-y-7'>
        <CourseHeader
          eyebrow='CURSO DO ZERO'
          title='Frações sem decorar regras'
          description='Cada assunto começa pela ideia...'
          bgClass='bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900'
          stats={[
            { value: "10", label: "módulos" },
            { value: "100", label: "exercícios" },
            { value: "✓", label: "resolução detalhada" },
            { value: "🔬", label: "laboratório visual" },
          ]}
        />

        <div className='tip rounded-2xl p-5 shadow-sm'>
          <b>{"Como estudar:"}</b>
          {
            " leia a ideia, observe o desenho, faça o exemplo\r\n        acompanhando os passos e só então tente os exercícios. Se esquecer uma regra, volte ao procedimento — não é\r\n        preciso decorar tudo de uma vez."
          }
        </div>

        <div className='grid lg:grid-cols-2 gap-6'>
          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <div className='flex items-center gap-3'>
              <span className='w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-black'>
                {"1"}
              </span>

              <h2 className='text-xl font-black'>{"O que é uma fração?"}</h2>
            </div>

            <p className='mt-4 text-slate-600 leading-7'>
              {
                "Uma fração representa uma ou mais partes de um inteiro dividido em\r\n            "
              }
              <b>{"partes iguais"}</b>
              <MathText>
                {
                  ". Em \\(\\frac{3}{4}\\), o 4 diz em quantas partes iguais o inteiro foi dividido; o 3 diz\r\n            quantas dessas partes estamos considerando.\r\n          "
                }
              </MathText>
            </p>

            <div className='my-5 flex justify-center'>
              <MiniFractionVisual />
            </div>

            <div className='grid sm:grid-cols-2 gap-3 text-sm'>
              <div className='bg-indigo-50 rounded-xl p-4'>
                <b>{"Numerador"}</b>
                <br />
                {"quantas partes pegamos."}
              </div>

              <div className='bg-amber-50 rounded-xl p-4'>
                <b>{"Denominador"}</b>
                <br />
                {"em quantas partes iguais dividimos."}
              </div>
            </div>
          </article>

          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <div className='flex items-center gap-3'>
              <span className='w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-black'>
                {"2"}
              </span>

              <h2 className='text-xl font-black'>{"Frações equivalentes"}</h2>
            </div>

            <p className='mt-4 text-slate-600 leading-7'>
              {
                "Frações equivalentes têm a mesma quantidade, embora possam estar\r\n            divididas em números diferentes de partes. Multiplicar ou dividir "
              }
              <b>
                {"numerador e denominador pelo mesmo\r\n              número"}
              </b>
              {" mantém o valor."}
            </p>

            <div className='paper rounded-xl p-5 mt-4 text-center text-lg'>
              <MathText>
                {
                  "\r\n            \\[\\frac12=\\frac{1\\times2}{2\\times2}=\\frac24=\\frac{2\\times2}{4\\times2}=\\frac48\\]"
                }
              </MathText>
            </div>

            <div className='success rounded-xl p-4 mt-4 text-sm'>
              <b>{"Por que funciona?"}</b>
              {
                " Se você dobra o número de pedaços,\r\n            também dobra a quantidade de pedaços que representa a mesma parte do inteiro."
              }
            </div>
          </article>
        </div>

        <div className='grid lg:grid-cols-2 gap-6'>
          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <h2 className='text-xl font-black'>{"3. Simplificação"}</h2>

            <p className='mt-3 text-slate-600'>
              {
                "Simplificar é escrever a mesma quantidade usando números menores."
              }
            </p>

            <div className='space-y-3 mt-4'>
              <div className='step' data-step='1'>
                <b>{"Procure um divisor comum."}</b>

                <div className='mt-1'>
                  <MathText>
                    {"Em \\(\\frac{12}{18}\\), 6 divide 12 e 18."}
                  </MathText>
                </div>
              </div>

              <div className='step' data-step='2'>
                <b>{"Divida os dois pelo mesmo número."}</b>

                <div className='mt-1'>
                  <MathText>{"\\(12\\div6=2\\) e \\(18\\div6=3\\)."}</MathText>
                </div>
              </div>

              <div className='step' data-step='3'>
                <b>{"Escreva a fração simplificada."}</b>

                <div className='mt-1'>
                  <MathText>{"\\[\\frac{12}{18}=\\frac23\\]"}</MathText>
                </div>
              </div>
            </div>
          </article>

          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <h2 className='text-xl font-black'>{"4. Comparação de frações"}</h2>

            <div className='space-y-3 mt-4 text-sm'>
              <div className='bg-slate-50 rounded-xl p-4'>
                <b>{"Mesmo denominador:"}</b>
                <MathText>
                  {
                    " compare os numeradores.\r\n              \\(\\frac35>\\frac15\\)."
                  }
                </MathText>
              </div>

              <div className='bg-slate-50 rounded-xl p-4'>
                <b>{"Mesmo numerador:"}</b>
                <MathText>
                  {
                    " o menor denominador produz partes maiores.\r\n              \\(\\frac12>\\frac13\\)."
                  }
                </MathText>
              </div>

              <div className='bg-slate-50 rounded-xl p-4'>
                <b>{"Denominadores diferentes:"}</b>
                {
                  " transforme as frações para um\r\n              denominador comum e compare os numeradores."
                }
              </div>
            </div>

            <div className='mt-4 text-center'>
              <MathText>
                {
                  "\\[\\frac23=\\frac6{9}\\quad\\text{e}\\quad\\frac34=\\frac9{12}\\]"
                }
              </MathText>
            </div>
          </article>
        </div>

        <div className='bg-white rounded-2xl border shadow-sm p-6'>
          <h2 className='text-2xl font-black'>{"5. Adição e subtração"}</h2>
          <div className='grid lg:grid-cols-2 gap-6 mt-5'>
            <div>
              <h3 className='font-bold text-indigo-800'>
                {"Denominadores iguais"}
              </h3>

              <p className='text-sm text-slate-600 mt-2'>
                {
                  "As partes têm o mesmo tamanho. Conservamos o denominador e somamos ou\r\n              subtraímos os numeradores."
                }
              </p>

              <p className='text-center font-bold p-5 text-xl'>
                <MathText>
                  {"\\[\\frac25+\\frac15=\\frac{2+1}{5}=\\frac35\\]"}
                </MathText>
              </p>
            </div>

            <div>
              <h3 className='font-bold text-indigo-800'>
                {"Demonstrável: denominadores diferentes — método do MMC"}
              </h3>
              <div>
                <p className='text-center font-bold p-5 text-2xl'>
                  <MathText>
                    {
                      "\\(\\frac{a}{b}\\) + \\(\\frac{c}{d}\\) = \\(\\frac{ad + bc}{bd}\\)"
                    }
                  </MathText>
                </p>
              </div>
              <h3 className='font-bold text-indigo-800'>De onde vem:</h3>
              <p className='mt-3 text-slate-600'>
                <MathText>
                  {
                    'Você só pode somar coisas de mesma "natureza" (ex.: 2 maçãs + 3 maçãs = 5 maçãs). Em uma fração, o denominador diz em quantas fatias a pizza foi cortada (o tamanho do pedaço), e o numerador diz quantas fatias você tem. Somar \\(\\frac12\\) + \\(\\frac13\\) diretamente não faz sentido porque os pedaços têm tamanhos diferentes. A saída é cortar as duas pizzas em pedaços do mesmo tamanho, multiplicando cada fração por "1 disfarçado" (já que multiplicar por \\(\\frac{d}{d}\\) ou \\(\\frac{b}{b}\\) não altera o valor do número):'
                  }
                </MathText>
              </p>
              <p className='text-center font-bold p-5 text-2xl'>
                <MathText>
                  {
                    "\\(\\frac{a}{b}\\cdot\\frac{d}{d}\\) + \\(\\frac{c}{d}\\cdot\\frac{b}{b}\\) = \\(\\frac{ad}{bd}+\\frac{bc}{bd}\\)"
                  }
                </MathText>
              </p>
              <p className='mt-3 text-slate-600'>
                <MathText>
                  {
                    "Agora que ambas têm o mesmo denominador ($bd$), os pedaços têm exatamente o mesmo tamanho e podemos apenas somar as quantidades de cima:"
                  }
                </MathText>
              </p>
              <p className='text-center font-bold p-5 text-2xl'>
                <MathText>{"\\(\\frac{ad + bc}{bd}\\)"}</MathText>
              </p>
              <ul className='mt-3 space-y-2 text-sm text-slate-700'>
                <li className='mb-3'>
                  <strong>Onde é usada:</strong> Sempre que você precisa juntar
                  ou comparar partes que foram divididas em escalas diferentes
                  (finanças, receitas, medidas de engenharia, equações
                  algébricas)
                </li>
                <li className='mb-3'>
                  <strong>Erros comuns:</strong> Somar numerador com numerador e
                  denominador com denominador
                  <MathText>
                    {
                      "\\(\\frac{a}{b} + \\frac{c}{d} = \\frac{a + c}{b + d}\\). Se isso fosse verdade, metade de uma pizza mais metade de uma pizza \\(\\frac{1}{2}\\) + \\(\\frac{1}{2}\\) daria \\(\\frac{2}{4}\\), que ainda é só metade!"
                    }
                  </MathText>
                </li>
                <li className='mb-3'>
                  <strong>Observações:</strong> O famoso MMC não é obrigatório
                  para somar frações; ele é apenas um atalho inteligente para
                  encontrar o menor denominador comum possível e evitar que você
                  tenha que simplificar números gigantes no final.
                </li>
              </ul>
              .
              <ol className='mt-3 space-y-2 text-sm list-decimal list-inside text-slate-700'>
                <li>
                  {"Encontre o "}
                  <b>{"MMC"}</b>
                  {" dos denominadores."}
                </li>

                <li>
                  {"O MMC será o "}
                  <b>{"novo denominador"}</b>
                  {"."}
                </li>

                <li>
                  {"Para cada fração, faça "}
                  <b>{"MMC ÷ denominador original"}</b>
                  {"."}
                </li>

                <li>
                  {"Multiplique o resultado pelo "}
                  <b>{"numerador original"}</b>
                  {"."}
                </li>

                <li>{"Repita para a outra fração."}</li>

                <li className='mb-3'>
                  {"Some ou subtraia os "}
                  <b>{"novos numeradores"}</b>
                  {"."}
                </li>

                <li>{"Simplifique, se for possível."}</li>
              </ol>
            </div>
          </div>

          <div className='paper rounded-2xl p-5 mt-6'>
            <div className='text-sm font-bold text-indigo-700 mb-3'>
              {"EXEMPLO GUIADO"}
            </div>

            <div className='grid md:grid-cols-2 gap-4 text-sm'>
              <div className='step' data-step='1'>
                <b>{"MMC:"}</b>
                <MathText>{" \\(MMC(4,3)=12\\)."}</MathText>
              </div>

              <div className='step' data-step='2'>
                <b>{"Primeira fração:"}</b>
                <MathText>
                  {
                    " \\(12\\div4=3\\); \\(3\\times1=3\\). Então\r\n              \\(\\frac14=\\frac3{12}\\)."
                  }
                </MathText>
              </div>

              <div className='step' data-step='3'>
                <b>{"Segunda fração:"}</b>
                <MathText>
                  {
                    " \\(12\\div3=4\\); \\(4\\times2=8\\). Então\r\n              \\(\\frac23=\\frac8{12}\\)."
                  }
                </MathText>
              </div>

              <div className='step' data-step='4'>
                <b>{"Some:"}</b>
                <MathText>
                  {" \\(\\frac3{12}+\\frac8{12}=\\frac{11}{12}\\)."}
                </MathText>
              </div>
            </div>
          </div>
        </div>

        <div className='grid lg:grid-cols-2 gap-6'>
          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <h2 className='text-xl font-black'>
              {"6. Frações impróprias e números mistos"}
            </h2>

            <p className='mt-3 text-slate-600'>
              {
                "Quando o numerador é maior ou igual ao denominador, temos uma fração imprópria.\r\n            Ela pode representar mais de um inteiro."
              }
            </p>

            <div className='paper rounded-xl p-5 mt-4'>
              <b>{"Fração imprópria → número misto"}</b>

              <div className='space-y-2 mt-3 mb-3 text-2xl text-center'>
                <MathText>{"\\(\\frac74\\) $=$"}</MathText>{" "}
                <span className='text-base'>
                  <MathText>{"\\(7\\div4=1\\) com resto \\(3\\)"}</MathText>
                </span>
              </div>

              <div className='space-y-2 text-sm'>
                {
                  "O quociente é a parte inteira, o resto vira o numerador e o denominador\r\n              permanece."
                }
              </div>

              <div className='text-center mt-2'>
                <MathText>{"\\[\\boxed{\\frac74=1\\frac34}\\]"}</MathText>
              </div>
            </div>

            <div className='bg-indigo-50 rounded-xl p-4 mt-4 text-sm'>
              <b>{"Misto → imprópria:"}</b>
              {
                " multiplique a parte inteira\r\n            pelo denominador, some o numerador e conserve o\r\n            denominador."
              }
              <br />
              <MathText>
                {"\\[2\\frac34=\\frac{2\\times4+3}{4}=\\frac{11}{4}\\]"}
              </MathText>
            </div>
          </article>

          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <h2 className='text-xl font-black'>{"7. Multiplicação"}</h2>
            <div>
              <p className='text-center font-bold text-2xl p=5 mt-5 mb-5'>
                <MathText>
                  {
                    "\\(\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}\\)"
                  }
                </MathText>
              </p>

              <h3 className='font-bold text-indigo-800'>
                {
                  "Demonstrável: multiplique numerador com numerador e denominador com denominador. Depois\r\n            simplifique."
                }
              </h3>
            </div>
            <h3 className='font-bold text-indigo-800 mt-3 mb-3'>
              De onde vem:
            </h3>

            <p>
              <MathText>
                {
                  'Na matemática, a palavra "de" significa multiplicação. Calcular $\\frac{2}{3} \\cdot \\frac{4}{5}$ é o mesmo que perguntar:\nquanto é $\\frac{2}{3}$ de $\\frac{4}{5}$? Imagine um retângulo de lado 1 por 1 (área total $= 1$):'
                }
              </MathText>
            </p>
            <ol className='list-decimal list-inside mt-3 space-y-2 text-slate-700'>
              <li>
                <MathText>
                  {
                    "Na horizontal, dividimos em $d$ partes e pegamos $c$ delas \\(\\frac{c}{d}\\)."
                  }
                </MathText>
              </li>
              <li>
                <MathText>
                  {
                    "Na vertical, dividimos em $b$ partes e pegamos $a$ delas \\(\\frac{a}{b}\\)."
                  }
                </MathText>
              </li>
              <li>
                <MathText>
                  {
                    "O retângulo inteiro ficou fatiado em uma grade de $b \\cdot d$ quadradinhos iguais (esse é o novo denominador). A área que satisfaz as duas escolhas ao mesmo tempo é um sub-retângulo com $a \\cdot c$ quadradinhos (esse é o novo numerador).\nLogo, a fração da área total ocupada é $\\frac{a \\cdot c}{b \\cdot d}$."
                  }
                </MathText>
              </li>
            </ol>

            <div className='space-y-3 mt-4'>
              <div className='step' data-step='1'>
                <MathText>{"\\[\\frac23\\times\\frac34\\]"}</MathText>
              </div>

              <div className='step' data-step='2'>
                <MathText>
                  {"Multiplique os numeradores: \\(2\\times3=6\\)."}
                </MathText>
              </div>

              <div className='step' data-step='3'>
                <MathText>
                  {"Multiplique os denominadores: \\(3\\times4=12\\)."}
                </MathText>
              </div>

              <div className='step' data-step='4'>
                <MathText>{"\\[\\frac6{12}=\\frac12\\]"}</MathText>
              </div>
            </div>

            <ul className='mt-3 space-y-2 text-sm text-slate-700'>
              <li className='mt-3  mb-3'>
                <strong>Onde é usada:</strong> Para calcular fração de uma
                fração (porcentagens sucessivas, probabilidade de eventos
                independentes, escala e proporções).
              </li>
              <li className='mb-3'>
                <strong>Erros comuns:</strong> Achar que precisa tirar MMC antes
                de multiplicar, ou fazer a multiplicação "em cruz" (que só se
                usa em igualdade de frações, na regra de três).
              </li>
              <li className='mb-3'>
                <strong>Observações: </strong>
                <MathText>
                  {
                    "Você pode simplificar qualquer numerador com qualquer denominador antes de multiplicar. Isso acontece porque a ordem dos fatores na multiplicação não altera o produto: $\\frac{a \\cdot c}{b \\cdot d} = \\frac{a}{d} \\cdot \\frac{c}{b}$."
                  }
                </MathText>
              </li>
            </ul>
          </article>
        </div>

        <div className='grid lg:grid-cols-2 gap-6'>
          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <h2 className='text-xl font-black'>
              {"8. Divisão — entenda antes de aplicar a regra"}
            </h2>
            <p className='text-center font-bold text-2xl p=5 mt-5 mb-5'>
              <MathText>
                {
                  "\\(\\frac{\\frac{a}{b}}{\\frac{c}{d}}\\) $=$ \\(\\frac{a}{b} \\cdot \\frac{d}{c}\\)"
                }
              </MathText>
            </p>
            <h3 className='font-bold text-indigo-800 mt-3 mb-3'>
              De onde vem:
            </h3>
            <p>
              "Essa é talvez a regra mais decorada e menos entendida da escola,
              mas a prova tem apenas duas linhas. Escreva a divisão como uma
              fração de frações:
              <br />
              <span className='text-3xl text-center block mt-3'>
                <MathText>
                  {"\\(\\frac{\\frac{a}{b}}{\\frac{c}{d}}\\)"}
                </MathText>
              </span>
            </p>
            <p>
              O nosso único objetivo é sumir com o denominador de baixo
              <MathText>{"(\\(\\frac{c}{d}\\)"}</MathText>, transformando-o em
              1. Qual número multiplicado por{" "}
              <MathText>{"\\(\\frac{c}{d}\\)"}</MathText> dá 1? O próprio
              inverso dele, <MathText>{"\\(\\frac{d}{c}\\)"}</MathText>. Para
              não alterar o valor da expressão original, multiplicamos tanto em
              cima quanto em baixo por{" "}
              <MathText>{"\\(\\frac{d}{c}\\)"}</MathText> (o nosso "1
              disfarçado" de novo):
            </p>
            <p className='text-center font-bold text-2xl p=5 mt-5 mb-5'>
              <MathText>
                {
                  "\\(\\frac{\\frac{a}{b} \\cdot \\frac{d}{c}}{\\underbrace{\\frac{c}{d} \\cdot \\frac{d}{c}}_{= 1}}\\) $=$ \\(\\frac{\\frac{a}{b} \\cdot \\frac{d}{c}}{1}\\) $=$ \\(\\frac{a}{b} \\cdot \\frac{d}{c}\\)"
                }
              </MathText>
            </p>
            <p className='mt-3 text-slate-600'>
              <MathText>
                {
                  "Dividir \\(\\frac34\\) por \\(\\frac12\\) significa perguntar: "
                }
              </MathText>
              <b>{"quantas metades cabem em três quartos?"}</b>
            </p>
            <div className='space-y-3 mt-4 text-sm'>
              <div className='step' data-step='1'>
                <MathText>
                  {"Escreva a operação: \\(\\frac34\\div\\frac12\\)."}
                </MathText>
              </div>

              <div className='step' data-step='2'>
                <MathText>
                  {"Mantenha a primeira fração: \\(\\frac34\\)."}
                </MathText>
              </div>

              <div className='step' data-step='3'>
                <MathText>
                  {"Inverta a segunda: \\(\\frac12\\to\\frac21\\)."}
                </MathText>
              </div>

              <div className='step' data-step='4'>
                <MathText>
                  {
                    "Troque \\(\\div\\) por \\(\\times\\): \\(\\frac34\\times\\frac21\\)."
                  }
                </MathText>
              </div>

              <div className='step' data-step='5'>
                <MathText>
                  {"Multiplique e simplifique: \\(\\frac64=\\frac32\\)."}
                </MathText>
              </div>
            </div>
            <div className='warning rounded-xl p-4 mt-4 text-sm'>
              <b>{"Atenção:"}</b>
              {
                " nunca inverta a primeira fração. Na divisão,\r\n            somente a segunda fração é invertida."
              }
            </div>
            <ul className='mt-3 space-y-2 text-sm text-slate-700'>
              <li>
                <strong>Onde é usada:</strong> Sempre que você precisa descobrir
                quantas vezes uma parte cabe dentro de outra (ex.: quantos copos
                de <MathText>{"\\(\\frac{1}{4}\\)"}</MathText> de litro cabem em
                uma garrafa de <MathText>{"\\(\\frac{3}{2}\\)"}</MathText> de
                litro).
              </li>
              <li>
                <strong>Erros comuns:</strong> Inverter a primeira fração em vez
                da segunda, ou esquecer que um número inteiro{" "}
                <MathText>{"n"}</MathText> pode ser escrito como{" "}
                <MathText>{"\\(\\frac{n}{1}\\)"}</MathText> na hora de
                invertê-lo (o inverso de <MathText>{"5"}</MathText> é{" "}
                <MathText>{"\\(\\frac{1}{5}\\)"}</MathText>).
              </li>
              <li>
                <strong>Observações:</strong> Essa regra explica por que dividir
                por <MathText>{"0,5"}</MathText> (que é{" "}
                <MathText>{"\\(\\frac{1}{2}\\)"}</MathText>) é o mesmo que
                multiplicar por <MathText>{"2"}</MathText>. Afinal, dividir por{" "}
                <MathText>{"\\(\\frac{1}{2}\\)"}</MathText> é multiplicar pelo
                inverso, que é <MathText>{"\\(\\frac{2}{1}\\)"}</MathText>.
              </li>
            </ul>
          </article>

          <article className='bg-white rounded-2xl border p-6 shadow-sm'>
            <h2 className='text-xl font-black'>{"9. Operações combinadas"}</h2>

            <p className='mt-3 text-slate-600'>
              {
                "A ordem importa. Resolva primeiro parênteses; depois multiplicações e divisões;\r\n            por último adições e subtrações."
              }
            </p>

            <div className='paper rounded-xl p-5 mt-4 text-base'>
              <div>
                <b>{"Exemplo:"}</b>
                <MathText>{" \\(\\frac12+\\frac13\\times\\frac34\\)"}</MathText>
              </div>
              <br />

              <div className='mt-3'>
                <MathText>
                  {"1. Multiplicação: \\(\\frac13\\times\\frac34=\\frac14\\)."}
                </MathText>
              </div>
              <br />
              <div>
                <MathText>
                  {"2. Adição: \\(\\frac12+\\frac14=\\frac34\\)."}
                </MathText>
              </div>

              <div className='mt-2 text-center'>
                <MathText>{"\\[\\boxed{\\frac34}\\]"}</MathText>
              </div>
            </div>

            <div className='tip rounded-xl p-4 mt-4 text-sm'>
              <b>{"Regra prática:"}</b>
              {
                " não resolva simplesmente da esquerda para a\r\n            direita quando houver operações de prioridades diferentes."
              }
            </div>
          </article>
        </div>

        <article className='bg-white rounded-2xl border p-6 shadow-sm'>
          <h2 className='text-xl font-black'>
            {"10. Checklist para qualquer questão"}
          </h2>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-sm'>
            <div className='bg-slate-50 rounded-xl p-4'>
              <b>{"① Identifique"}</b>
              <br />
              {"Qual operação aparece?"}
            </div>

            <div className='bg-slate-50 rounded-xl p-4'>
              <b>{"② Prepare"}</b>
              <br />
              {"Precisa de MMC ou conversão?"}
            </div>

            <div className='bg-slate-50 rounded-xl p-4'>
              <b>{"③ Calcule"}</b>
              <br />
              {"Siga os passos na ordem."}
            </div>

            <div className='bg-slate-50 rounded-xl p-4'>
              <b>{"④ Confira"}</b>
              <br />
              {"Simplifique e veja se o resultado faz sentido.\r\n          "}
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
