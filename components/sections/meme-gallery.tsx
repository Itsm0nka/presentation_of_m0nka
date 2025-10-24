"use client"

import { useEffect, useRef, useState } from "react"
import { RefreshCw } from "lucide-react"

interface Meme {
  id: number
  text: string
  category: string
}

export function MemeGallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [memes, setMemes] = useState<Meme[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const ref = useRef(null)

const defaultMemes: Meme[] = [
  { id: 1, text: "Код работает, и ты боишься его трогать.", category: "Программирование" },
  { id: 2, text: "Баг оказался 'фичей' — и ты делаешь вид, что так и задумано.", category: "Отладка" },
  { id: 3, text: "ИИ не отберёт твою работу, если ты первым научишься пользоваться им.", category: "AI" },
  { id: 4, text: "Код не работает? Перезапусти себя.", category: "Мотивация" },
  { id: 5, text: "Это работает на моём компьютере, почему не работает на сервере?", category: "Deployment" },
  { id: 6, text: "Я не баг, я фича. Я не фича, я баг. Я не знаю, что я.", category: "Философия" },
  { id: 7, text: "Комментировал код. Теперь сам не понимаю, что хотел сказать.", category: "Программирование" },
  { id: 8, text: "Лучший способ исправить баг — удалить его вместе с функцией.", category: "Отладка" },
  { id: 9, text: "Если работает — не трогай. Если не работает — всё равно не трогай.", category: "Опыт" },
  { id: 10, text: "Тесты зелёные. В проде всё красное.", category: "Deployment" },
  { id: 11, text: "Сначала делаем костыль, потом называем это MVP.", category: "Стартапы" },
  { id: 12, text: "Git push — и молитва.", category: "DevOps" },
  { id: 13, text: "Моя производительность прямо пропорциональна количеству кофе.", category: "Жизнь" },
  { id: 14, text: "Сначала я писал код, потом код начал писать меня.", category: "AI" },
  { id: 15, text: "Сеньор — это джун, который перестал бояться своих багов.", category: "Мотивация" },
  { id: 16, text: "Джун пишет код. Мид пишет костыли. Сеньор пишет документацию.", category: "Карьерный рост" },
  { id: 17, text: "Баги не исчезают. Они просто мигрируют в прод.", category: "Отладка" },
  { id: 18, text: "У каждого великого кода есть тёмное прошлое в виде костыля.", category: "Программирование" },
  { id: 19, text: "Бэкэнд говорит, что фронт виноват. Фронт говорит, что бэкэнд.", category: "Fullstack" },
  { id: 20, text: "Самый страшный баг — тот, что исчезает, когда ты открываешь консоль.", category: "Отладка" },
  { id: 21, text: "Код без комментариев — как роман без пунктуации.", category: "Программирование" },
  { id: 22, text: "Каждый refactor — это билет в ад из merge conflict’ов.", category: "Git" },
  { id: 23, text: "Босс: «Почему баг?» — Я: «Это неожиданное поведение системы».", category: "Работа" },
  { id: 24, text: "Когда код компилируется с первого раза — настораживает.", category: "Программирование" },
  { id: 25, text: "Лучший debugger — это друг, который спрашивает: «А зачем ты это вообще сделал?»", category: "Отладка" },
  { id: 26, text: "Каждый раз, когда я открываю старый проект, где-то плачет один сеньор.", category: "Философия" },
  { id: 27, text: "Пишу тесты после релиза. Для истории.", category: "Тестирование" },
  { id: 28, text: "AI не заменит программиста, но заставит его писать чище.", category: "AI" },
  { id: 29, text: "Scrum — это просто способ заставить людей называть хаос процессом.", category: "Менеджмент" },
  { id: 30, text: "Когда пишешь код в 3 ночи — баги тоже спят.", category: "Ночь" },
  { id: 31, text: "Деплой прошёл успешно. Но никто не радуется.", category: "Deployment" },
  { id: 32, text: "Stack Overflow — мой наставник, мой друг, мой бог.", category: "Программирование" }
]
  useEffect(() => {
    setMemes(defaultMemes)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const generateNewMeme = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 800))

    const newMeme: Meme = {
      id: Math.random(),
      text: defaultMemes[Math.floor(Math.random() * defaultMemes.length)].text,
      category: "Random",
    }

    setMemes((prev) => [newMeme, ...prev.slice(0, 5)])
    setIsLoading(false)
  }

  return (
    <section className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text text-balance">IT Memlar</h2>
          <button
            onClick={generateNewMeme}
            disabled={isLoading}
            className="button-glow flex items-center gap-2 px-6 py-3 bg-accent text-background font-semibold rounded-lg transition-all duration-300 disabled:opacity-50"
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#c0191f")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#e51e1b")}
          >
            <RefreshCw size={20} className={isLoading ? "animate-spin" : ""} />
            Yangi meme
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memes.map((meme, i) => (
            <div
              key={meme.id}
              className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-accent/20 text-accent-neon text-sm rounded-full">
                  {meme.category}
                </span>
              </div>
              <p className="text-lg text-gray-300 font-semibold leading-relaxed">"{meme.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
