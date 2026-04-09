import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [villesDepart, setVillesDepart] = useState([]);
  const [villesArrivee, setVillesArrivee] = useState([]);
  const [villeDepart, setVilleDepart] = useState("");
  const [villeArrivee, setVilleArrivee] = useState("");
  const [voyages, setVoyages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

const API_URL = "https://oncf-xi.vercel.app/voyages/search-json";

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setError("");
      const response = await axios.get(API_URL);
      setVillesDepart(response.data.villesDepart || []);
      setVillesArrivee(response.data.villesArrivee || []);
    } catch (err) {
      setError("Serveur indisponible, réessayer.");
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const response = await axios.get(API_URL, {
        params: {
          ville_depart: villeDepart,
          ville_arrivee: villeArrivee,
        },
      });

      setVoyages(response.data.voyages || []);
    } catch (err) {
      setError("Serveur indisponible, réessayer.");
      setVoyages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    const temp = villeDepart;
    setVilleDepart(villeArrivee);
    setVilleArrivee(temp);
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logoBox}>
          <span style={styles.logoIcon}>🚆</span>
          <div>
            <div style={styles.logoText}>ONCF Voyage Search</div>
            <div style={styles.logoSub}>Trouvez votre trajet en 5 secondes</div>
          </div>
        </div>
        <button style={styles.homeBtn}>Accueil</button>
      </header>

      <main style={styles.main}>
        <section style={styles.searchCard}>
          <h1 style={styles.title}>Rechercher un voyage</h1>
          <p style={styles.subtitle}>
            Choisissez votre ville de départ et votre ville d’arrivée.
          </p>

          <form onSubmit={handleSearch} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Ville de départ</label>
              <select
                value={villeDepart}
                onChange={(e) => setVilleDepart(e.target.value)}
                style={styles.select}
                required
              >
                <option value="">Choisir une ville</option>
                {villesDepart.map((ville, index) => (
                  <option key={index} value={ville}>
                    {ville}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Ville d’arrivée</label>
              <select
                value={villeArrivee}
                onChange={(e) => setVilleArrivee(e.target.value)}
                style={styles.select}
                required
              >
                <option value="">Choisir une ville</option>
                {villesArrivee.map((ville, index) => (
                  <option key={index} value={ville}>
                    {ville}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.buttonsRow}>
              <button type="button" onClick={handleSwap} style={styles.swapBtn}>
                Inverser départ/arrivée
              </button>
              <button type="submit" style={styles.searchBtn}>
                Rechercher
              </button>
            </div>
          </form>
        </section>

        <section style={styles.resultsCard}>
          <div style={styles.resultsHeader}>
            <h2 style={styles.resultsTitle}>Voyages disponibles</h2>
          </div>

          {loading && <p style={styles.infoText}>Recherche en cours...</p>}

          {error && <p style={styles.errorText}>{error}</p>}

          {!loading && searched && !error && voyages.length === 0 && (
            <p style={styles.infoText}>Aucun voyage trouvé pour ce trajet.</p>
          )}

          {!loading && voyages.length > 0 && (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Code voyage</th>
                    <th style={styles.th}>Heure départ</th>
                    <th style={styles.th}>Ville départ</th>
                    <th style={styles.th}>Heure arrivée</th>
                    <th style={styles.th}>Ville arrivée</th>
                    <th style={styles.th}>Prix</th>
                    <th style={styles.th}>Badge</th>
                  </tr>
                </thead>
                <tbody>
                  {voyages.map((voyage) => (
                    <tr key={voyage.id}>
                      <td style={styles.td}>{voyage.code_voyage}</td>
                      <td style={styles.td}>{voyage.heureDepart}</td>
                      <td style={styles.td}>{voyage.villeDepart}</td>
                      <td style={styles.td}>{voyage.heureDarrivee}</td>
                      <td style={styles.td}>{voyage.villeDarrivee}</td>
                      <td style={styles.td}>{voyage.prixVoyage} DH</td>
                      <td style={styles.td}>
                        <span style={styles.badge}>
                          {voyage.prixVoyage < 100 ? "Promo" : "Direct"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  header: {
    maxWidth: "1100px",
    margin: "0 auto 30px",
    background: "#fff",
    borderRadius: "18px",
    padding: "18px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    flexWrap: "wrap",
    gap: "12px",
  },
  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  logoIcon: {
    fontSize: "32px",
  },
  logoText: {
    fontWeight: "bold",
    fontSize: "20px",
    color: "#0d3b8e",
  },
  logoSub: {
    fontSize: "13px",
    color: "#6b7280",
  },
  homeBtn: {
    background: "#0d3b8e",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  main: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  searchCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    marginBottom: "25px",
  },
  title: {
    margin: 0,
    color: "#111827",
    fontSize: "32px",
  },
  subtitle: {
    color: "#6b7280",
    marginTop: "10px",
    marginBottom: "25px",
  },
  form: {
    display: "grid",
    gap: "18px",
  },
  inputGroup: {
    display: "grid",
    gap: "8px",
  },
  label: {
    fontWeight: "bold",
    color: "#374151",
  },
  select: {
    height: "50px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    padding: "0 12px",
    fontSize: "15px",
  },
  buttonsRow: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  swapBtn: {
    background: "#eef2ff",
    color: "#1d4ed8",
    border: "none",
    borderRadius: "12px",
    padding: "12px 16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  searchBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 18px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  resultsCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  },
  resultsHeader: {
    marginBottom: "20px",
  },
  resultsTitle: {
    margin: 0,
    color: "#111827",
  },
  infoText: {
    color: "#6b7280",
    fontWeight: "bold",
  },
  errorText: {
    color: "#dc2626",
    fontWeight: "bold",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "14px",
    background: "#f3f4f6",
    color: "#374151",
    fontSize: "14px",
  },
  td: {
    padding: "14px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
  },
  badge: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "bold",
  },
};