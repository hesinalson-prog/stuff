import { useState } from 'react'
import {
  Tractor,
  ShoppingBag,
  Truck,
  Plus,
  Trash2,
  Check,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Star,
  Layers
} from 'lucide-react'

export default function App () {
  // Kontrolli i faqeve: 'landing' ose 'app'
  const [view, setView] = useState('landing')
  // Kontrolli i roleve brenda aplikacionit: 'horeca' ose 'fermer'
  const [roli, setRoli] = useState('horeca')

  // Databaza Simulative e Produkteve në Kohë Reale
  const [produktet, setProduktet] = useState([
    {
      id: 1,
      emri: 'Domate Serre (Kategoria A)',
      fermeri: 'AgroLushnja LLC',
      sasia: 1200,
      cmimi: 0.7,
      vendndodhja: 'Lushnje',
      koha: 'Pas 2 ditësh'
    },
    {
      id: 2,
      emri: 'Patate e Re Korçe',
      fermeri: 'Farma Gjergji',
      sasia: 2500,
      cmimi: 0.45,
      vendndodhja: 'Korçë',
      koha: 'Gati për vjelje'
    },
    {
      id: 3,
      emri: 'Speca Babure të Verdha',
      fermeri: 'EkoProdhim Divjakë',
      sasia: 800,
      cmimi: 0.85,
      vendndodhja: 'Divjakë',
      koha: 'Pas 3 ditësh'
    },
    {
      id: 4,
      emri: 'Mollë Golden premium',
      fermeri: 'Pometoret e Dibrës',
      sasia: 4000,
      cmimi: 0.6,
      vendndodhja: 'Dibër',
      koha: 'Gati tani'
    }
  ])

  // Shtimi i një produkti të ri nga Fermeri
  const [riProdukt, setRiProdukt] = useState({
    emri: '',
    sasia: '',
    cmimi: '',
    vendndodhja: 'Lushnje',
    koha: 'Gati tani'
  })
  // Shporta e blerjeve për HoReCa
  const [shporta, setShporta] = useState([])
  const [porosiSukses, setPorosiSukses] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('success')

  const showMessage = (text, type = 'success') => {
    setMessage(text)
    setMessageType(type)
    window.setTimeout(() => setMessage(''), 3500)
  }

  // Logjika: Shto produkt në treg
  const handleKrijoProdukt = e => {
    e.preventDefault()
    if (!riProdukt.emri || !riProdukt.sasia || !riProdukt.cmimi) return

    const produktiRi = {
      id: Date.now(),
      emri: riProdukt.emri,
      fermeri: 'Farma Ime (Ju)',
      sasia: parseFloat(riProdukt.sasia),
      cmimi: parseFloat(riProdukt.cmimi),
      vendndodhja: riProdukt.vendndodhja,
      koha: riProdukt.koha
    }

    setProduktet([produktiRi, ...produktet])
    setRiProdukt({
      emri: '',
      sasia: '',
      cmimi: '',
      vendndodhja: 'Lushnje',
      koha: 'Gati tani'
    })
    showMessage('Sukses! Produkti u publikua në rrjetin B2B.', 'success')
  }

  // Logjika: Shporta
  const handleShtoNeShporte = prod => {
    if (shporta.find(item => item.id === prod.id)) {
      showMessage('Ky produkt gjendet tashmë në shportën tuaj.', 'error')
      return
    }
    setShporta([...shporta, { ...prod, sasiaPorositur: 100 }]) // Default 100kg për bizneset
    showMessage('Produkti u shtua në shportë.', 'success')
  }

  const handleNdryshoSasi = (id, sasia) => {
    const value = Number(sasia)
    if (Number.isNaN(value)) return

    setShporta(
      shporta.map(item =>
        item.id === id
          ? { ...item, sasiaPorositur: Math.max(10, Math.round(value)) }
          : item
      )
    )
  }

  const handleHiqProdukt = id => {
    setShporta(shporta.filter(item => item.id !== id))
  }

  // Llogaritjet Financiare (Modeli i Biznesit të Platformës)
  const nentotali = shporta.reduce(
    (sum, item) => sum + item.cmimi * item.sasiaPorositur,
    0
  )
  const komisioniYne = nentotali * 0.04 // Komisioni 4% i AgroLink
  const transportiBaze = shporta.length > 0 ? 25 : 0
  // Algoritmi Smart: Nëse ka më shumë se 1 produkt në shportë, ulet kosto e transportit sepse kombinohen rrugët
  const kursimiSmartLogjistike = shporta.length > 1 ? transportiBaze * 0.4 : 0
  const totaliGjithsej =
    nentotali + komisioniYne + transportiBaze - kursimiSmartLogjistike

  const handleKonfirmoPorosine = () => {
    setPorosiSukses(true)
    setTimeout(() => {
      setShporta([])
      setPorosiSukses(false)
    }, 4000)
  }

  return (
    <div className='min-h-screen bg-slate-50 text-slate-800 font-sans antialiased'>
      {/* GLOBAL NAVBAR */}
      <nav className='bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm transition-all'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between'>
          <div
            className='flex items-center gap-3 cursor-pointer'
            onClick={() => setView('landing')}
          >
            <div className='bg-emerald-600 text-white p-2 rounded-xl shadow-md'>
              <Tractor size={22} />
            </div>
            <span className='text-xl font-bold tracking-tight text-slate-900'>
              Agro<span className='text-emerald-600'>Link</span>{' '}
              <span className='text-xs bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full'>
                B2B
              </span>
            </span>
          </div>

          <div className='flex items-center gap-4'>
            {view === 'landing' ? (
              <button
                onClick={() => setView('app')}
                className='bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm'
              >
                Hap Prototipin Live
              </button>
            ) : (
              <div className='flex items-center gap-3'>
                <div className='bg-slate-100 p-1 rounded-xl flex gap-1 border border-slate-200'>
                  <button
                    onClick={() => setRoli('horeca')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                      roli === 'horeca'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    <ShoppingBag size={14} /> Pamja HoReCa
                  </button>
                  <button
                    onClick={() => setRoli('fermer')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                      roli === 'fermer'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    <Tractor size={14} /> Pamja Fermer
                  </button>
                </div>
                <button
                  onClick={() => setView('landing')}
                  className='text-xs font-medium text-slate-500 hover:text-slate-800 underline'
                >
                  Dalje
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* ------------------------- LANDING PAGE VIEW ------------------------- */}
      {view === 'landing' && (
        <div>
          {/* HERO */}
          <section className='bg-gradient-to-b from-emerald-50/60 via-white to-white py-20 text-center'>
            <div className='max-w-4xl mx-auto px-4'>
              <span className='inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full mb-6 border border-emerald-200'>
                <ShieldCheck size={14} /> Platformë Digjitale e Verifikuar
              </span>
              <h1 className='text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-none'>
                Lidhni Fermën Direkt me{' '}
                <span className='text-emerald-600'>Restorantin</span> tuaj.
              </h1>
              <p className='mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed'>
                Eliminoni rishitësit dhe monopolet. Treg i hapur për HoReCa dhe
                marketet që kërkojnë furnizim të garantuar, pa ndërmjetës.
              </p>
              <div className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'>
                <button
                  onClick={() => {
                    setView('app')
                    setRoli('horeca')
                  }}
                  className='bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition'
                >
                  Porosit si Restorant <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => {
                    setView('app')
                    setRoli('fermer')
                  }}
                  className='bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold px-8 py-4 rounded-xl shadow-sm transition'
                >
                  Listo Mallin si Fermer
                </button>
              </div>
            </div>
          </section>

          {/* VALUE PROP / PROBLEMET */}
          <section className='py-20 bg-white border-t border-slate-100'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
              <div className='text-center max-w-2xl mx-auto mb-16'>
                <h2 className='text-3xl font-extrabold text-slate-900'>
                  Zgjidhja e Problemeve Kritike
                </h2>
                <p className='text-slate-500 mt-2'>
                  Pse tregu tradicional është i dëmtuar dhe si e ndreq AgroLink.
                </p>
              </div>
              <div className='grid md:grid-cols-2 gap-8'>
                <div className='bg-amber-50/60 p-8 rounded-2xl border border-amber-100'>
                  <h3 className='font-bold text-lg text-amber-900 mb-2'>
                    Për Fermerët Lokalë
                  </h3>
                  <p className='text-sm text-slate-600 leading-relaxed'>
                    Mbyllni ciklin e humbjeve. Mos u detyroni t'i shisni
                    produktet tuaja me çmime qesharake te grumbulluesit vetëm
                    sepse nuk keni transport apo akses te hotelet e mëdha.
                  </p>
                </div>
                <div className='bg-emerald-50/60 p-8 rounded-2xl border border-emerald-100'>
                  <h3 className='font-bold text-lg text-emerald-900 mb-2'>
                    Për HoReCa & Markete
                  </h3>
                  <p className='text-sm text-slate-600 leading-relaxed'>
                    Gjeni produkte bio direkt nga ara me çmime fikse dhe
                    transparente. Shmangni rritjen artificiale të çmimeve nga
                    ndërmjetësit dhe siguroni furnizim të qëndrueshëm.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* MODELI SMART I LOGJISTIKES */}
          <section className='py-16 bg-slate-900 text-white'>
            <div className='max-w-5xl mx-auto px-4 text-center'>
              <h2 className='text-2xl sm:text-3xl font-bold'>
                Elementi Inteligjent Logjistik 💡
              </h2>
              <p className='text-slate-400 mt-4 max-w-2xl mx-auto text-sm'>
                Ne disponojmë rrjetin tonë logjistik me kamionë të optimizuar
                dhe operojmë me fermat që janë më të largëta. Sistemi ynë
                kombinon automatikisht porositë e disa bizneseve të vogla që
                ndodhen në të njëjtin aks rrugor, duke krijuar një itinerar të
                vetëm transporti. Rezultati? Kostot e transportit ulen deri në
                40% për të gjithë, edhe për fermerët e largët.
              </p>
              <div className='mt-10 grid grid-cols-2 md:grid-cols-4 gap-6'>
                <div className='p-4 bg-slate-800/50 border border-slate-700 rounded-xl'>
                  <h4 className='font-bold text-xl text-emerald-400'>
                    3% - 5%
                  </h4>
                  <p className='text-xs text-slate-400 mt-1'>
                    Komision për Transaksion
                  </p>
                </div>
                <div className='p-4 bg-slate-800/50 border border-slate-700 rounded-xl'>
                  <h4 className='font-bold text-xl text-emerald-400'>
                    Premium
                  </h4>
                  <p className='text-xs text-slate-400 mt-1'>
                    Model Abonimi Mujor
                  </p>
                </div>
                <div className='p-4 bg-slate-800/50 border border-slate-700 rounded-xl'>
                  <h4 className='font-bold text-xl text-emerald-400'>
                    Kamionë të disponueshëm
                  </h4>
                  <p className='text-xs text-slate-400 mt-1'>
                    Transport i sigurt edhe për fermat e largëta
                  </p>
                </div>
                <div className='p-4 bg-slate-800/50 border border-slate-700 rounded-xl'>
                  <h4 className='font-bold text-xl text-emerald-400'>100%</h4>
                  <p className='text-xs text-slate-400 mt-1'>
                    Transparencë Çmimi
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ------------------------- INTERACTIVE PROTOTYPE VIEW ------------------------- */}
      {view === 'app' && (
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          {/* BANNERI SIMULATOR */}
          <div className='bg-emerald-900 text-emerald-100 p-4 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md'>
            <div className='flex items-center gap-3'>
              <div className='bg-emerald-800 p-2 rounded-xl text-emerald-400'>
                <Layers size={20} />
              </div>
              <div>
                <h3 className='font-bold text-sm text-white'>
                  Ambjent Simulimi i Prototipit
                </h3>
                <p className='text-xs text-emerald-300'>
                  Të dhënat ndryshojnë në kohë reale kur kryeni veprime.
                </p>
              </div>
            </div>
            <div className='text-xs font-semibold bg-emerald-800 text-white px-3 py-1.5 rounded-xl border border-emerald-700'>
              Roli Aktiv:{' '}
              <span className='text-amber-400 uppercase tracking-wider ml-1'>
                {roli}
              </span>
            </div>
          </div>

          {message && (
            <div
              className={`mb-6 max-w-7xl rounded-2xl border px-5 py-4 text-sm shadow-sm sm:px-6 lg:px-8 ${
                messageType === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              {message}
            </div>
          )}

          {/* INTERFACA E FERMERIT */}
          {roli === 'fermer' && (
            <div className='grid lg:grid-cols-3 gap-8'>
              {/* Formular për listim të ri */}
              <div className='bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit'>
                <h3 className='font-bold text-base text-slate-900 mb-4 flex items-center gap-2'>
                  <Plus size={18} className='text-emerald-600' /> Listo Prodhim
                  të Ri
                </h3>
                <form onSubmit={handleKrijoProdukt} className='space-y-4'>
                  <div>
                    <label className='text-xs font-bold text-slate-600 block mb-1'>
                      Emri i Kulturës Bujqësore
                    </label>
                    <input
                      type='text'
                      required
                      placeholder='p.sh. Speca të kuq pa fara, Mollë'
                      value={riProdukt.emri}
                      onChange={e =>
                        setRiProdukt({ ...riProdukt, emri: e.target.value })
                      }
                      className='w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500'
                    />
                  </div>
                  <div className='grid grid-cols-2 gap-3'>
                    <div>
                      <label className='text-xs font-bold text-slate-600 block mb-1'>
                        Sasia Totale (kg)
                      </label>
                      <input
                        type='number'
                        required
                        placeholder='1000'
                        value={riProdukt.sasia}
                        onChange={e =>
                          setRiProdukt({ ...riProdukt, sasia: e.target.value })
                        }
                        className='w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500'
                      />
                    </div>
                    <div>
                      <label className='text-xs font-bold text-slate-600 block mb-1'>
                        Çmimi / kg (€)
                      </label>
                      <input
                        type='number'
                        step='0.01'
                        required
                        placeholder='0.60'
                        value={riProdukt.cmimi}
                        onChange={e =>
                          setRiProdukt({ ...riProdukt, cmimi: e.target.value })
                        }
                        className='w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500'
                      />
                    </div>
                  </div>
                  <div>
                    <label className='text-xs font-bold text-slate-600 block mb-1'>
                      Rrethi (Origjina)
                    </label>
                    <select
                      value={riProdukt.vendndodhja}
                      onChange={e =>
                        setRiProdukt({
                          ...riProdukt,
                          vendndodhja: e.target.value
                        })
                      }
                      className='w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500'
                    >
                      <option value='Lushnje'>Lushnje</option>
                      <option value='Divjakë'>Divjakë</option>
                      <option value='Korçë'>Korçë</option>
                      <option value='Fier'>Fier</option>
                      <option value='Dibër'>Dibër</option>
                    </select>
                  </div>
                  <div>
                    <label className='text-xs font-bold text-slate-600 block mb-1'>
                      Koha kur është gati
                    </label>
                    <select
                      value={riProdukt.koha}
                      onChange={e =>
                        setRiProdukt({ ...riProdukt, koha: e.target.value })
                      }
                      className='w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500'
                    >
                      <option value='Gati tani'>Gati tani</option>
                      <option value='Pas 2 ditësh'>Pas 2 ditësh</option>
                      <option value='Pas 5 ditësh'>Pas 5 ditësh</option>
                    </select>
                  </div>
                  <button
                    type='submit'
                    className='w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition'
                  >
                    Publiko në Platformë
                  </button>
                </form>
              </div>

              {/* Lista e mallit ekzistues të fermerëve */}
              <div className='lg:col-span-2 space-y-4'>
                <h3 className='font-bold text-base text-slate-900'>
                  Pasqyra e Stokut Tuaj në Treg
                </h3>
                <div className='grid sm:grid-cols-2 gap-4'>
                  {produktet.map(p => (
                    <div
                      key={p.id}
                      className='bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative'
                    >
                      <span className='absolute top-4 right-4 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold px-2 py-0.5 rounded-md'>
                        {p.koha}
                      </span>
                      <h4 className='font-bold text-slate-900 text-sm pr-12'>
                        {p.emri}
                      </h4>
                      <p className='text-xs text-slate-400 mt-0.5'>
                        ID: #{p.id.toString().slice(-4)}
                      </p>

                      <div className='mt-4 grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100'>
                        <div>
                          <span className='text-slate-400 block text-[10px] uppercase'>
                            Sasia në stok
                          </span>
                          <span className='font-bold text-slate-800'>
                            {p.sasia} kg
                          </span>
                        </div>
                        <div>
                          <span className='text-slate-400 block text-[10px] uppercase'>
                            Çmimi juaj
                          </span>
                          <span className='font-bold text-emerald-600'>
                            {p.cmimi.toFixed(2)}€ / kg
                          </span>
                        </div>
                      </div>
                      <div className='mt-4 flex items-center justify-between text-xs text-slate-500'>
                        <span className='flex items-center gap-1'>
                          <MapPin size={12} /> {p.vendndodhja}
                        </span>
                        <span className='text-amber-600 font-medium flex items-center gap-1'>
                          <Star size={12} fill='currentColor' /> Publik i hapur
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* INTERFACA E HORECA (RESTORANTET / MARKETET) */}
          {roli === 'horeca' && (
            <div className='grid lg:grid-cols-3 gap-8'>
              {/* Marketplace i produkteve */}
              <div className='lg:col-span-2 space-y-4'>
                <div className='flex justify-between items-center'>
                  <h3 className='font-bold text-base text-slate-900'>
                    Bli direkt pa ndërmjetës
                  </h3>
                  <span className='text-xs text-slate-500'>
                    {produktet.length} Oferta Lokale Aktive
                  </span>
                </div>

                <div className='grid sm:grid-cols-2 gap-4'>
                  {produktet.map(p => (
                    <div
                      key={p.id}
                      className='bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500 transition flex flex-col justify-between'
                    >
                      <div>
                        <div className='flex justify-between items-start mb-2'>
                          <span className='bg-amber-50 text-amber-800 border border-amber-100 text-[10px] font-bold px-2 py-0.5 rounded-md'>
                            {p.koha}
                          </span>
                          <span className='text-emerald-600 font-black text-base'>
                            {p.cmimi.toFixed(2)}€/kg
                          </span>
                        </div>
                        <h4 className='font-bold text-slate-900 text-sm'>
                          {p.emri}
                        </h4>
                        <p className='text-xs text-slate-400 mt-0.5'>
                          Nga: {p.fermeri}
                        </p>

                        <div className='mt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-50 pt-3'>
                          <p className='flex items-center gap-1 text-slate-500'>
                            <MapPin size={13} /> Origjina:{' '}
                            <span className='font-medium text-slate-800'>
                              {p.vendndodhja}
                            </span>
                          </p>
                          <p>
                            Kapaciteti total:{' '}
                            <span className='font-medium text-slate-800'>
                              {p.sasia} kg e lirë
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleShtoNeShporte(p)}
                        className='w-full mt-5 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-1.5'
                      >
                        <Plus size={14} /> Shto në shportë B2B
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shporta dhe Llogaritja e Logjistikës Inteligjente */}
              <div className='bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit sticky top-24'>
                <h3 className='font-bold text-base text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3'>
                  <ShoppingBag size={18} className='text-emerald-600' /> Detajet
                  e Furnizimit
                </h3>

                {porosiSukses ? (
                  <div className='text-center py-8 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 space-y-3'>
                    <div className='w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-sm'>
                      <Check size={22} />
                    </div>
                    <h4 className='font-bold text-sm'>
                      Porosia u regjistrua me sukses!
                    </h4>
                    <p className='text-xs text-slate-600 px-2'>
                      Sistemi krijoi itinerarin e kombinuar me porositë e tjera
                      në zonën tuaj.
                    </p>
                  </div>
                ) : shporta.length === 0 ? (
                  <div className='text-center py-12 text-slate-400 text-xs'>
                    <ShoppingBag
                      size={36}
                      className='mx-auto mb-2 text-slate-200'
                    />
                    Shporta juaj është bosh. Shto produkte nga tregu për të parë
                    simulimin e logjistikës.
                  </div>
                ) : (
                  <div className='space-y-4'>
                    {/* Lista e produkteve në shportë */}
                    <div className='max-h-56 overflow-y-auto space-y-3 pr-1'>
                      {shporta.map(item => (
                        <div
                          key={item.id}
                          className='text-xs bg-slate-50 p-3 rounded-xl border border-slate-100 relative'
                        >
                          <button
                            onClick={() => handleHiqProdukt(item.id)}
                            className='absolute top-2.5 right-2.5 text-slate-400 hover:text-rose-600'
                          >
                            <Trash2 size={13} />
                          </button>
                          <h5 className='font-bold text-slate-900 pr-6'>
                            {item.emri}
                          </h5>
                          <p className='text-[10px] text-slate-400'>
                            {item.fermeri}
                          </p>

                          <div className='mt-3 flex items-center justify-between'>
                            <div className='flex items-center gap-1'>
                              <span className='text-[10px] text-slate-500'>
                                Sasia (kg):
                              </span>
                              <input
                                type='number'
                                step='50'
                                value={item.sasiaPorositur}
                                onChange={e =>
                                  handleNdryshoSasi(
                                    item.id,
                                    parseInt(e.target.value)
                                  )
                                }
                                className='w-16 bg-white border border-slate-200 rounded px-1 py-0.5 font-bold text-center text-slate-800 focus:outline-none'
                              />
                            </div>
                            <span className='font-bold text-slate-900'>
                              {(item.cmimi * item.sasiaPorositur).toFixed(2)}€
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Alarmi i Logjistikës Smart */}
                    <div className='bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-950'>
                      <p className='font-bold flex items-center gap-1 text-amber-900'>
                        <Truck size={14} /> Algoritmi i Itinerarit Smart
                      </p>
                      {shporta.length > 1 ? (
                        <p className='mt-1 text-[11px] text-amber-800 font-medium'>
                          ✓ Sukses! Sistemi kombinoi 2 lokacione në një kamion
                          të vetëm. Fitoni 40% ulje në transport.
                        </p>
                      ) : (
                        <p className='mt-1 text-[11px] text-slate-500'>
                          Shto më shumë se 1 produkt në shportë për të
                          aktivizuar kombinimin e itinerarit logjistik dhe për
                          të ulur kostot.
                        </p>
                      )}
                    </div>

                    {/* Fatura përmbledhëse */}
                    <div className='pt-3 border-t border-slate-100 text-xs space-y-2'>
                      <div className='flex justify-between text-slate-600'>
                        <span>Vlera e mallit:</span>
                        <span className='font-semibold text-slate-900'>
                          {nentotali.toFixed(2)}€
                        </span>
                      </div>
                      <div className='flex justify-between text-slate-600'>
                        <span>Komisioni i AgroLink (4%):</span>
                        <span className='font-semibold text-slate-900'>
                          {komisioniYne.toFixed(2)}€
                        </span>
                      </div>
                      <div className='flex justify-between text-slate-600'>
                        <span>Transporti i kalkuluar:</span>
                        <span className='font-semibold text-slate-900'>
                          +{transportiBaze.toFixed(2)}€
                        </span>
                      </div>
                      {kursimiSmartLogjistike > 0 && (
                        <div className='flex justify-between text-emerald-600 font-semibold'>
                          <span>Zbritje (Itinerari Smart):</span>
                          <span>-{kursimiSmartLogjistike.toFixed(2)}€</span>
                        </div>
                      )}
                      <div className='flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-100'>
                        <span>Totali Përfundimtar:</span>
                        <span className='text-emerald-600 text-base'>
                          {totaliGjithsej.toFixed(2)}€
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleKonfirmoPorosine}
                      className='w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider shadow-md transition'
                    >
                      Konfirmo dhe Paguaj B2B
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* GLOBAL FOOTER */}
      <footer className='bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-center text-xs mt-20'>
        <p>
          &copy; {new Date().getFullYear()} AgroLink B2B. Të gjitha të drejtat
          të rezervuara.
        </p>
      </footer>
    </div>
  )
}
