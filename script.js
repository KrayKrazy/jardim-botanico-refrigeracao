/**
 * JARDIM BOTÂNICO REFRIGERAÇÃO PRIME
 * Engenharia de Conversão, Diagnóstico em Condomínios e Encaminhamento WhatsApp
 * Telefone Alvo: (61) 98195-2874 (5561981952874)
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMERO = '5561981952874';

  // Detecta e persiste origem do tráfego (Google Ads vs Site Orgânico)
  const params = new URLSearchParams(window.location.search);
  const isAdsParam = params.has('gclid') || params.has('gad_source') || params.has('gbraid') || params.has('wbraid') ||
    (params.get('utm_source') || '').toLowerCase() === 'google' ||
    (params.get('utm_medium') || '').toLowerCase() === 'cpc';
  if (isAdsParam) {
    sessionStorage.setItem('jb_lead_origin', 'Google Ads');
  } else if (!sessionStorage.getItem('jb_lead_origin')) {
    sessionStorage.setItem('jb_lead_origin', 'Site');
  }
  const leadOrigin = sessionStorage.getItem('jb_lead_origin') || 'Site';
  const originTag = `[Origem: ${leadOrigin}]`;

  function reportWhatsAppConversion() {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18567582787/rnG1CNK46s4dEMOo25VF',
        value: 100.0,
        currency: 'BRL'
      });
    }
  }

  // 1. Efeito de Scroll no Header
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 2. Menu Mobile Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 3. Seleção Interativa de Pills (Simulador de Condomínios)
  const pillGroups = document.querySelectorAll('.pill-group');
  pillGroups.forEach(group => {
    const buttons = group.querySelectorAll('.pill-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // 4. Envio do Diagnóstico Prime para o WhatsApp (61) 98195-2874
  const btnEnviarDiagnostico = document.getElementById('btnEnviarDiagnostico');
  if (btnEnviarDiagnostico) {
    btnEnviarDiagnostico.addEventListener('click', () => {
      const getActiveVal = (groupName) => {
        const activeBtn = document.querySelector(`.pill-group[data-group="${groupName}"] .pill-btn.active`);
        return activeBtn ? activeBtn.getAttribute('data-val') : 'Não especificado';
      };

      const aparelho = getActiveVal('aparelho');
      const marca = getActiveVal('marca');
      const defeito = getActiveVal('defeito');
      const condominio = getActiveVal('condominio');

      const mensagem = `Olá, Jardim Botânico Refrigeração! ${originTag} Gostaria de agendar uma visita técnica em condomínio:

🏰 *Condomínio/Local:* ${condominio}
❄️ *Equipamento:* ${aparelho}
🏷️ *Marca:* ${marca}
⚠️ *Problema apresentado:* ${defeito}

Gostaria de verificar a disponibilidade de horário e os procedimentos para liberação na portaria hoje.`;

      reportWhatsAppConversion();
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // 4b. Tag de origem e disparo de conversão em todos os links wa.me da página
  document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    try {
      const url = new URL(link.href);
      const currentText = url.searchParams.get('text') || 'Olá! Gostaria de solicitar um atendimento.';
      if (!currentText.includes('[Origem:')) {
        url.searchParams.set('text', `${currentText} ${originTag}`);
        link.href = url.toString();
      }
      link.addEventListener('click', reportWhatsAppConversion);
    } catch (_) {}
  });

  // 5. Suavização de Accordions FAQ
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.open) {
            otherItem.removeAttribute('open');
          }
        });
      }
    });
  });
});
