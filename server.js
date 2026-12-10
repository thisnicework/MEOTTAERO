import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import * as db from './data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Redirect from mottaero to meottaero
app.use((req, res, next) => {
  const host = req.get('host') || '';
  if (host.includes('mottaero')) {
    const newHost = host.replace('mottaero', 'meottaero');
    return res.redirect(301, `https://${newHost}${req.originalUrl}`);
  }
  next();
});

// Set up template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets with caching headers for media
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.mp4') || filePath.endsWith('.jpg') || filePath.endsWith('.jpeg') || filePath.endsWith('.png')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
  }
}));

// Parse JSON and form request bodies (with larger limit for photo booth base64 uploads)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Middleware to inject active page and database helpers to templates
app.use((req, res, next) => {
  res.locals.activeMenu = '';
  res.locals.db = db;
  next();
});

// Route: Home Page
app.get('/', (req, res) => {
  const initialProject = db.getRandomProject();
  const initialStudent = initialProject ? db.getStudent(initialProject.studentId) : null;
  res.render('home', {
    title: '// MEOTTAERO',
    activeMenu: 'home',
    initialProject,
    initialStudent
  });
});

// Route: Projects Page (Semester list)
app.get('/projects', (req, res) => {
  const initialProject = db.getRandomProject();
  const initialStudent = initialProject ? db.getStudent(initialProject.studentId) : null;
  const semesters = db.getSemesters();
  res.render('projects', {
    title: '// MEOTTAERO',
    activeMenu: 'projects',
    semesters,
    initialProject,
    initialStudent
  });
});

// Route: Specific Semester (Projects in that semester)
app.get('/projects/:semester_id', async (req, res) => {
  const semesterId = req.params.semester_id;
  const semester = db.getSemester(semesterId);
  if (!semester) {
    return res.status(404).send('Semester not found');
  }
  const semesters = db.getSemesters();
  const projects = db.getProjectsBySemester(semesterId);

  let isSoldOut = false;
  try {
    const capacities = await db.getCapacities();
    const bookings = await db.getBookings();

    if (semesterId === 'the-sia-vol-2') {
      const siaCount = bookings.filter(b => {
        let eventId = '춤출자유vol-2';
        if (b.studentId) {
          if (b.studentId.includes('10대') || b.studentId.includes('20대') || b.studentId.includes('30대') || b.studentId.includes('40대') || b.studentId.includes('50대') || b.studentId.includes('60대')) {
            eventId = '다놀다농';
          } else if (b.studentId.includes('참가') || b.studentId.includes('관람')) {
            eventId = 'the-sia-vol-2';
          }
        }
        return eventId === 'the-sia-vol-2';
      }).length;
      const maxCapacity = capacities['the-sia-vol-2'] !== undefined ? capacities['the-sia-vol-2'] : 150;
      isSoldOut = siaCount >= maxCapacity;
    } else if (semesterId === '다놀다농') {
      const danongCount = bookings.filter(b => {
        let eventId = '춤출자유vol-2';
        if (b.studentId) {
          if (b.studentId.includes('10대') || b.studentId.includes('20대') || b.studentId.includes('30대') || b.studentId.includes('40대') || b.studentId.includes('50대') || b.studentId.includes('60대')) {
            eventId = '다놀다농';
          } else if (b.studentId.includes('참가') || b.studentId.includes('관람')) {
            eventId = 'the-sia-vol-2';
          }
        }
        return eventId === '다놀다농';
      }).length;
      const maxCapacity = capacities['다놀다농'] !== undefined ? capacities['다놀다농'] : 50;
      isSoldOut = danongCount >= maxCapacity;
    }
  } catch (error) {
    console.error('Error calculating isSoldOut in GET /projects/:semester_id:', error);
  }

  res.render('semester', {
    title: `// MEOTTAERO — ${semester.title}`,
    activeMenu: 'projects',
    semesters,
    activeSemester: semester,
    projects,
    isSoldOut
  });
});

// Route: Crew Page
app.get('/crew', (req, res) => {
  const initialProject = db.getRandomProject();
  const initialStudent = initialProject ? db.getStudent(initialProject.studentId) : null;
  const students = db.getStudents();
  res.render('crew', {
    title: '// MEOTTAERO',
    activeMenu: 'crew',
    students,
    initialProject,
    initialStudent
  });
});

// Route: Specific Crew Member Page (Crew member details and their projects list)
app.get('/crew/:student_id', (req, res) => {
  const studentId = req.params.student_id;
  const student = db.getStudent(studentId);
  if (!student) {
    return res.status(404).send('Crew member not found');
  }
  const students = db.getStudents();
  const projects = db.getProjectsByStudent(studentId);
  res.render('crew_member', {
    title: `// MEOTTAERO — ${student.name}`,
    activeMenu: 'crew',
    students,
    activeStudent: student,
    projects
  });
});

// Route: Project Details from Crew Context
app.get('/crew/:student_id/:project_slug', (req, res) => {
  const { student_id, project_slug } = req.params;
  const student = db.getStudent(student_id);
  const project = db.getProjectBySlug(student_id, project_slug);
  if (!student || !project) {
    return res.status(404).send('Project not found');
  }
  const semester = db.getSemester(project.semesterId);
  const siblingProjects = db.getProjectsByStudent(student_id);
  res.render('project_detail', {
    title: `// MEOTTAERO — ${student.name} — ${project.title}`,
    activeMenu: 'crew',
    context: 'student',
    student,
    project,
    semester,
    siblingProjects
  });
});

// Route: Project Details from Semester Context
app.get('/projects/:semester_id/:project_slug', (req, res) => {
  const { semester_id, project_slug } = req.params;
  const semester = db.getSemester(semester_id);
  // Find project by slug and semesterId
  const project = db.getProjects().find(p => p.semesterId === semester_id && p.slug === project_slug);
  if (!semester || !project) {
    return res.status(404).send('Project not found');
  }
  const student = db.getStudent(project.studentId);
  const siblingProjects = db.getProjectsBySemester(semester_id);
  res.render('project_detail', {
    title: `// MEOTTAERO — ${student.name} — ${project.title}`,
    activeMenu: 'projects',
    context: 'semester',
    student,
    project,
    semester,
    siblingProjects
  });
});

// Route: About Page
app.get('/about', (req, res) => {
  res.render('about', {
    title: '// MEOTTAERO — About',
    activeMenu: 'about'
  });
});

// Route: Play Page (Soundboard / Sequencer)
app.get('/play', (req, res) => {
  res.render('play', {
    title: '// MEOTTAERO — Play',
    activeMenu: 'play'
  });
});

// Route: Leaked Wiki Page (Deep Web style)
app.get('/wiki', (req, res) => {
  res.render('wiki', {
    title: '// MEOTTAERO — Hidden Mainframe',
    activeMenu: 'wiki'
  });
});

// Route: Photo Booth Page
app.get('/booth', (req, res) => {
  res.render('booth', {
    title: '// MEOTTAERO — Booth',
    activeMenu: 'booth'
  });
});

// Route: HETEROTOPIA Hidden Guestbook Page
app.get(['/HETEROTOPIA', '/heterotopia'], (req, res) => {
  res.render('heterotopia', {
    title: '⟪방주: HETEROTOPIA⟫',
    activeMenu: 'heterotopia'
  });
});

// Route: SIDANCE ✕ FUTURE YOU Interactive Media Art Installation
app.get(['/sidance', '/SIDANCE'], (req, res) => {
  res.render('sidance', {
    title: '// SIDANCE — FUTURE YOU',
    activeMenu: 'sidance'
  });
});

// Route: HETEROTOPIA Live Stream Page
app.get(['/HETEROTOPIA/stream', '/heterotopia/stream', '/stream', '/live'], (req, res) => {
  res.render('stream', {
    title: '⟪방주: HETEROTOPIA — STREAM⟫',
    activeMenu: 'stream'
  });
});

// Route: HETEROTOPIA Archive Page (#1 ~ #N feed)
app.get(['/HETEROTOPIA/archive', '/heterotopia/archive', '/archive'], (req, res) => {
  res.render('archive', {
    title: '⟪방주: HETEROTOPIA — GUESTBOOK⟫',
    activeMenu: 'heterotopia'
  });
});

// API: Get Heterotopia Cards
app.get('/api/heterotopia/cards', async (req, res) => {
  try {
    const cards = await db.getHeterotopiaCards();
    res.json({ success: true, cards });
  } catch (err) {
    console.error('Error in GET /api/heterotopia/cards:', err);
    res.status(500).json({ error: err.message });
  }
});

// API: Save New Heterotopia Card
app.post('/api/heterotopia/cards', async (req, res) => {
  try {
    const cardData = req.body;
    if (!cardData.text && !cardData.photo) {
      return res.status(400).json({ error: '텍스트나 사진 중 하나는 작성해 주세요.' });
    }
    const newCard = await db.saveHeterotopiaCard(cardData);
    res.json({ success: true, card: newCard });
  } catch (err) {
    console.error('Error in POST /api/heterotopia/cards:', err);
    res.status(500).json({ error: err.message });
  }
});

// API: Update Card Position after drag
app.patch('/api/heterotopia/cards/:id/position', async (req, res) => {
  try {
    const { id } = req.params;
    const { x, y } = req.body;
    await db.updateHeterotopiaCardPosition(id, x, y);
    res.json({ success: true });
  } catch (err) {
    console.error('Error updating card position:', err);
    res.status(500).json({ error: err.message });
  }
});

// API: Exhibition Venue Broadcast Frame Upload
app.post('/api/stream/broadcast', async (req, res) => {
  const { image } = req.body || {};
  if (image) {
    await db.saveLiveStreamFrame(image);
    return res.json({ success: true });
  }
  res.status(400).json({ error: 'No image frame provided' });
});

// API: Visitor Fetch Live Exhibition Video Stream
app.get('/api/stream/live', async (req, res) => {
  const info = await db.getLiveStreamFrame();
  res.json({
    success: true,
    ...info
  });
});

// Route: API Upload to Supabase Storage
app.post('/api/booth/upload', async (req, res) => {
  const { image } = req.body;
  if (!image) {
    return res.status(400).json({ error: 'No image data provided' });
  }

  try {
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');
    // Generate KST (Korea Standard Time) filename: meottaero_YYYYMMDD_HHMMSS.jpg
    const date = new Date();
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const kst = new Date(utc + (9 * 3600000));

    const yyyy = kst.getFullYear();
    const mm = String(kst.getMonth() + 1).padStart(2, '0');
    const dd = String(kst.getDate()).padStart(2, '0');
    const hh = String(kst.getHours()).padStart(2, '0');
    const min = String(kst.getMinutes()).padStart(2, '0');
    const ss = String(kst.getSeconds()).padStart(2, '0');

    const fileName = `meottaero_${yyyy}${mm}${dd}_${hh}${min}${ss}.jpg`;

    const result = await db.uploadBoothPhoto(fileName, buffer);
    if (result.success) {
      return res.json({ success: true, path: result.path });
    } else {
      return res.status(500).json({ error: result.error });
    }
  } catch (err) {
    console.error('Booth upload route error:', err);
    return res.status(500).json({ error: err.message });
  }
});

// Route: API Upload Sidance Video to Supabase Storage (Cloud Only)
// Parse ANY incoming binary stream regardless of MIME parameters / commas
app.post('/api/sidance/record', express.raw({ type: () => true, limit: '100mb' }), async (req, res) => {
  const buffer = req.body;
  if (!Buffer.isBuffer(buffer) || buffer.length < 1000) {
    console.warn('[Sidance Record] Rejected invalid upload: buffer is not a valid Buffer or size < 1000 bytes');
    return res.status(400).json({ error: 'No valid video data provided (buffer empty or corrupted)' });
  }

  try {
    const date = new Date();
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const kst = new Date(utc + (9 * 3600000));

    const yyyy = kst.getFullYear();
    const mm = String(kst.getMonth() + 1).padStart(2, '0');
    const dd = String(kst.getDate()).padStart(2, '0');
    const hh = String(kst.getHours()).padStart(2, '0');
    const min = String(kst.getMinutes()).padStart(2, '0');
    const ss = String(kst.getSeconds()).padStart(2, '0');
    const ms = String(kst.getMilliseconds()).padStart(3, '0');

    // Inspect content-type or binary magic bytes to determine extension
    const rawContentType = (req.headers['content-type'] || '').toLowerCase();
    const isMp4 = rawContentType.includes('mp4') || (buffer.length > 8 && buffer.toString('utf8', 4, 8) === 'ftyp');
    const ext = isMp4 ? 'mp4' : 'webm';
    const mimeType = isMp4 ? 'video/mp4' : 'video/webm';

    const fileName = `sidance_${yyyy}${mm}${dd}_${hh}${min}${ss}_${ms}.${ext}`;

    const result = await db.uploadSidanceVideo(fileName, buffer, mimeType);
    if (result.success) {
      console.log(`[Sidance Record] Saved ${fileName} (${(buffer.length / 1024 / 1024).toFixed(2)} MB) to Supabase Storage`);
      return res.json(result);
    } else {
      console.error('[Sidance Record] Supabase upload failed:', result.error);
      return res.status(500).json({ error: result.error || 'Failed to upload recording to Supabase' });
    }
  } catch (err) {
    console.error('Sidance record upload error:', err);
    return res.status(500).json({ error: err.message });
  }
});

// Route: API Get All Sidance Recordings
app.get('/api/sidance/videos', async (req, res) => {
  try {
    const videos = await db.getSidanceVideos(100);
    res.json({ success: true, count: videos.length, videos });
  } catch (err) {
    console.error('Fetch sidance videos error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Route: Sidance Exhibition Video Archive Viewer Page
app.get(['/sidance/archive', '/sidance/videos'], async (req, res) => {
  try {
    const videos = await db.getSidanceVideos(100);
    res.render('sidance-archive', { videos });
  } catch (err) {
    console.error('Render sidance archive error:', err);
    res.status(500).send('Error loading archive');
  }
});

// Route: API Delete a Sidance Recording from Supabase Storage
app.delete('/api/sidance/videos/:fileName', async (req, res) => {
  const { fileName } = req.params;
  try {
    const result = await db.deleteSidanceVideo(fileName);
    if (result.success) {
      res.json({ success: true, fileName });
    } else {
      res.status(400).json({ error: result.error || 'Delete failed' });
    }
  } catch (err) {
    console.error('Delete sidance video error:', err);
    res.status(500).json({ error: err.message });
  }
});

function formatPhone(phoneStr) {
  if (!phoneStr) return '';
  const nums = phoneStr.replace(/[^0-9]/g, '');
  if (nums.length <= 3) return nums;
  if (nums.length <= 7) return `${nums.slice(0, 3)}-${nums.slice(3)}`;
  if (nums.length <= 11) return `${nums.slice(0, 3)}-${nums.slice(3, nums.length - 4)}-${nums.slice(nums.length - 4)}`;
  return `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7, 11)}`;
}

function isValidPhone(phoneStr) {
  if (!phoneStr) return false;
  const nums = phoneStr.replace(/[^0-9]/g, '');
  const mobileRegex = /^01[016789]\d{7,8}$/;
  const landlineRegex = /^0(2|[3-6][1-5])\d{7,8}$/;
  return mobileRegex.test(nums) || landlineRegex.test(nums);
}

// Route: POST Booking Form
app.post('/projects/:semesterId/book', async (req, res) => {
  const { semesterId } = req.params;

  if (['the-sia-vol-2', '다놀다농', '춤출자유vol-2', 'dance-marathon'].includes(semesterId)) {
    return res.status(403).json({ error: '신청이 마감된 행사입니다.' });
  }

  try {
    const capacities = await db.getCapacities();
    const bookings = await db.getBookings();

    if (semesterId === 'the-sia-vol-2') {
      const count = bookings.filter(b => {
        let eventId = '춤출자유vol-2';
        if (b.studentId) {
          if (b.studentId.includes('10대') || b.studentId.includes('20대') || b.studentId.includes('30대') || b.studentId.includes('40대') || b.studentId.includes('50대') || b.studentId.includes('60대')) {
            eventId = '다놀다농';
          } else if (b.studentId.includes('참가') || b.studentId.includes('관람')) {
            eventId = 'the-sia-vol-2';
          }
        }
        return eventId === 'the-sia-vol-2';
      }).length;
      const maxCapacity = capacities['the-sia-vol-2'] !== undefined ? capacities['the-sia-vol-2'] : 150;
      if (count >= maxCapacity) {
        return res.status(400).json({ error: '예매가 마감되었습니다.' });
      }

      const { name, phone, type, genre } = req.body;
      if (!name || !phone || !type || !genre) {
        return res.status(400).json({ error: '모든 필드를 올바르게 입력해 주세요.' });
      }
      if (!isValidPhone(phone)) {
        return res.status(400).json({ error: '올바른 전화번호 형식(예: 010-1234-5678)으로 입력해 주세요.' });
      }
      const formattedPhone = formatPhone(phone);
      const studentId = `${type} / ${genre}`;
      const newBooking = await db.saveBooking({ name, studentId, phone: formattedPhone, tickets: 1 });
      return res.json({ success: true, booking: newBooking });
    }

    if (semesterId === '다놀다농') {
      const count = bookings.filter(b => {
        let eventId = '춤출자유vol-2';
        if (b.studentId) {
          if (b.studentId.includes('10대') || b.studentId.includes('20대') || b.studentId.includes('30대') || b.studentId.includes('40대') || b.studentId.includes('50대') || b.studentId.includes('60대')) {
            eventId = '다놀다농';
          } else if (b.studentId.includes('참가') || b.studentId.includes('관람')) {
            eventId = 'the-sia-vol-2';
          }
        }
        return eventId === '다놀다농';
      }).length;
      const maxCapacity = capacities['다놀다농'] !== undefined ? capacities['다놀다농'] : 50;
      if (count >= maxCapacity) {
        return res.status(400).json({ error: '예매가 마감되었습니다.' });
      }

      const { name, phone, ageGroup, residence, referral, sessions } = req.body;
      if (!name || !phone || !ageGroup || !residence || !referral || !sessions || !Array.isArray(sessions) || sessions.length === 0) {
        return res.status(400).json({ error: '모든 필드를 올바르게 입력하고 신청 회차를 최소 하나 이상 선택해 주세요.' });
      }
      if (!isValidPhone(phone)) {
        return res.status(400).json({ error: '올바른 전화번호 형식(예: 010-1234-5678)으로 입력해 주세요.' });
      }
      const formattedPhone = formatPhone(phone);
      const studentId = `${ageGroup} / ${residence} / ${referral} / ${sessions.join(', ')}`;
      const newBooking = await db.saveBooking({ name, studentId, phone: formattedPhone, tickets: 1 });
      return res.json({ success: true, booking: newBooking });
    }
  } catch (error) {
    console.error(`Error in POST /projects/${semesterId}/book:`, error);
    return res.status(500).json({ error: '예매 처리 중 서버 오류가 발생했습니다.' });
  }

  return res.status(400).json({ error: '예매가 마감되었습니다.' });
});

// Auth middleware for admin routes (cookie-based)
function requireAdminAuth(req, res, next) {
  const cookies = req.headers.cookie ? Object.fromEntries(req.headers.cookie.split(';').map(c => c.trim().split('='))) : {};
  if (cookies.admin_session !== 'true') {
    return res.redirect('/login');
  }
  next();
}

// Route: Admin Login Page (GET)
app.get('/login', (req, res) => {
  res.render('login');
});

// Route: Admin Login Submit (POST)
app.post('/login', (req, res) => {
  const { password } = req.body;
  if (password === (process.env.ADMIN_PASSWORD || 'admin')) {
    res.cookie('admin_session', 'true', { httpOnly: true, path: '/' });
    return res.redirect('/admin');
  }
  res.render('login', { error: '비밀번호가 올바르지 않습니다.' });
});

// Route: Admin Bookings Dashboard
app.get('/admin', requireAdminAuth, async (req, res) => {
  try {
    let bookings = await db.getBookings();
    bookings = bookings.map(b => {
      let eventId = '춤출자유vol-2';
      if (b.studentId) {
        if (b.studentId.includes('10대') || b.studentId.includes('20대') || b.studentId.includes('30대') || b.studentId.includes('40대') || b.studentId.includes('50대') || b.studentId.includes('60대')) {
          eventId = '다놀다농';
        } else if (b.studentId.includes('참가') || b.studentId.includes('관람')) {
          eventId = 'the-sia-vol-2';
        }
      }
      return { ...b, eventId };
    });

    // Filter out bookings that belong to inactive/ended events
    bookings = bookings.filter(b => b.eventId === 'the-sia-vol-2');

    const capacities = await db.getCapacities();
    res.render('bookings', {
      title: '// MEOTTAERO — Admin Dashboard',
      activeMenu: 'admin',
      bookings,
      capacities
    });
  } catch (error) {
    console.error('Error in GET /admin:', error);
    res.status(500).send('대시보드를 로드하는 중 오류가 발생했습니다.');
  }
});

// Route: Admin redirect (backward compatibility for old path)
app.get('/admin/bookings', (req, res) => {
  res.redirect('/admin');
});

// Route: Export Bookings as CSV
app.get('/admin/export', requireAdminAuth, async (req, res) => {
  try {
    let bookings = await db.getBookings();
    const { event } = req.query;

    // Classify bookings
    bookings = bookings.map(b => {
      let eventId = '춤출자유vol-2';
      if (b.studentId) {
        if (b.studentId.includes('10대') || b.studentId.includes('20대') || b.studentId.includes('30대') || b.studentId.includes('40대') || b.studentId.includes('50대') || b.studentId.includes('60대')) {
          eventId = '다놀다농';
        } else if (b.studentId.includes('참가') || b.studentId.includes('관람')) {
          eventId = 'the-sia-vol-2';
        }
      }
      return { ...b, eventId };
    });

    // Filter if requested, otherwise exclude inactive events by default
    if (event && event !== 'all') {
      bookings = bookings.filter(b => b.eventId === event);
    } else {
      bookings = bookings.filter(b => b.eventId === 'the-sia-vol-2');
    }

    const formatKST = (dateStr) => {
      if (!dateStr) return '';
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      try {
        return new Intl.DateTimeFormat('sv-SE', {
          timeZone: 'Asia/Seoul',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }).format(d).replace(/-/g, '.');
      } catch (e) {
        return dateStr;
      }
    };

    const headers = ['공연', '이름', '구분 (학번/참가)', '연락처', '예매일시 (KST)'];
    const rows = bookings.map(b => [
      b.eventId === 'the-sia-vol-2' ? 'THE SIA Vol.2' : (b.eventId === '다놀다농' ? '다놀다농' : '춤 출 자유 Vol.2'),
      b.name,
      b.studentId,
      b.phone,
      formatKST(b.createdAt)
    ]);
    const csv = [headers, ...rows]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');

    const filename = event && event !== 'all' ? `bookings_${event}.csv` : 'bookings_all.csv';
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send('﻿' + csv);
  } catch (error) {
    console.error('Error in GET /admin/export:', error);
    res.status(500).send('내보내기 중 오류가 발생했습니다.');
  }
});

// Route: Update Booking Status (Admin Action)
app.post('/admin/update-status', requireAdminAuth, async (req, res) => {
  const { code, paymentConfirmed, smsSent } = req.body;
  if (!code) {
    return res.status(400).json({ error: '예매 코드가 필요합니다.' });
  }
  try {
    const success = await db.updateBookingStatus(code, { paymentConfirmed, smsSent });
    if (success) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: '예매 내역을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error in POST /admin/update-status:', error);
    res.status(500).json({ error: '상태 업데이트 중 서버 오류가 발생했습니다.' });
  }
});

// Route: Update Booking Capacity Settings (Admin Action)
app.post('/admin/update-capacity', requireAdminAuth, async (req, res) => {
  const { capacities } = req.body;
  if (!capacities || typeof capacities !== 'object') {
    return res.status(400).json({ error: '올바른 설정 데이터가 필요합니다.' });
  }
  try {
    await db.saveCapacities(capacities);
    res.json({ success: true });
  } catch (error) {
    console.error('Error in POST /admin/update-capacity:', error);
    res.status(500).json({ error: '인원 제한 설정 저장 중 서버 오류가 발생했습니다.' });
  }
});

// Route: DELETE Booking (Admin Action)
app.post('/admin/delete', requireAdminAuth, async (req, res) => {
  const { code, password } = req.body;
  if (!code) {
    return res.status(400).json({ error: '예매 코드가 필요합니다.' });
  }

  // Verify the admin password
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin';
  if (password !== adminPassword) {
    return res.status(403).json({ error: '비밀번호가 올바르지 않습니다.' });
  }

  try {
    const success = await db.deleteBooking(code);
    if (success) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: '예매 내역을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error in POST /admin/delete:', error);
    res.status(500).json({ error: '취소 처리 중 서버 오류가 발생했습니다.' });
  }
});

// ===================== Call Booth: /phone, /control, /speaker =====================
function isAdmin(req) {
  const cookies = req.headers.cookie ? Object.fromEntries(req.headers.cookie.split(';').map(c => c.trim().split('='))) : {};
  return cookies.admin_session === 'true';
}
function requireAdminApi(req, res, next) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'unauthorized' });
  next();
}
const noStore = (res) => res.setHeader('Cache-Control', 'no-store');

// Pages
app.get('/phone', (req, res) => res.render('phone'));
app.get('/control', (req, res) => res.render('control'));
app.get('/speaker', (req, res) => res.render('speaker'));

// State (polled by /phone and /control)
app.get('/api/call/state', async (req, res) => {
  noStore(res);
  res.json({ ...(await db.getCallState()), serverNow: Date.now() });
});

// Admin: dial
app.post('/api/call/dial', async (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 40);
  const minutes = Number(req.body.minutes);
  if (!name) return res.status(400).json({ error: '이름을 입력하세요.' });
  const duration = Math.min(Math.max(Math.round((minutes > 0 ? minutes : 3) * 60), 10), 30 * 60);
  const cur = await db.getCallState();
  if (cur.status === 'ringing' || cur.status === 'active') return res.status(409).json({ error: '이미 통화 중입니다.' });
  res.json(await db.dialCall(name, duration));
});

// Phone: answer / end
app.post('/api/call/answer', async (req, res) => {
  const s = await db.answerCall(String(req.body.callId || ''));
  if (!s) return res.status(409).json({ error: 'not ringing' });
  res.json(s);
});
app.post('/api/call/end', async (req, res) => {
  const allowed = ['hangup', 'declined', 'admin'];
  let reason = allowed.includes(req.body.reason) ? req.body.reason : 'hangup';
  res.json(await db.endCall(String(req.body.callId || ''), reason));
});
app.post('/api/call/report', async (req, res) => {
  const { ok, error, size, mime, retry } = req.body || {};
  const info = { ok: !!ok, error: String(error || '').slice(0, 200), size: Number(size) || 0, mime: String(mime || '').slice(0, 40), retry: Number(retry) || 0 };
  res.json(await db.reportUpload(String(req.body.callId || ''), info));
});
app.post('/api/call/reset', async (req, res) => res.json(await db.resetCall()));

// Phone: upload recording (raw audio body)
app.post('/api/call/record', express.raw({ type: () => true, limit: '50mb' }), async (req, res) => {
  const buffer = req.body;
  if (!Buffer.isBuffer(buffer) || buffer.length < 500) return res.status(400).json({ error: 'empty recording' });
  let name = '';
  try { name = decodeURIComponent(String(req.headers['x-call-name'] || '')); } catch { name = ''; }
  const ct = (req.headers['content-type'] || '').toLowerCase();
  const isMp4 = ct.includes('mp4') || (buffer.length > 8 && buffer.toString('utf8', 4, 8) === 'ftyp');
  const isOgg = ct.includes('ogg');
  const ext = isMp4 ? 'mp4' : isOgg ? 'ogg' : 'webm';
  const result = await db.saveCallRecording(name.slice(0, 40), buffer, ext, isMp4 ? 'audio/mp4' : isOgg ? 'audio/ogg' : 'audio/webm');
  if (!result.success) return res.status(500).json({ error: result.error });
  res.json(result);
});

// Speaker: heartbeat + play command (speaker polls, control commands)
const speakerPublic = (s) => ({ playing: !!s.playing, volume: s.volume ?? 2, mode: s.mode || 'ambient', now: s.now || '', cue: s.cue || '', cueId: s.cueId || 0, nextId: s.nextId || 0 });
app.post('/api/speaker/heartbeat', async (req, res) => {
  noStore(res);
  const now = typeof req.body.now === 'string' ? req.body.now.slice(0, 60) : '';
  res.json(speakerPublic(await db.patchSpeakerState({ lastSeen: Date.now(), now })));
});
app.get('/api/speaker/state', async (req, res) => {
  noStore(res);
  const s = await db.getSpeakerState();
  res.json({ ...speakerPublic(s), connected: Date.now() - s.lastSeen < 8000 });
});
app.post('/api/speaker/command', async (req, res) => {
  const cur = await db.getSpeakerState();
  const patch = {};
  if (req.body.playing !== undefined) patch.playing = !!req.body.playing;
  if (req.body.volume !== undefined) patch.volume = Math.min(Math.max(Number(req.body.volume) || 0, 0), 5);
  if (req.body.mode === 'ambient' || req.body.mode === 'single') patch.mode = req.body.mode;
  if (typeof req.body.cue === 'string' && /^\d{14}_[A-Za-z0-9_-]+\.(mp4|webm|m4a|ogg)$/.test(req.body.cue)) {
    patch.cue = req.body.cue; patch.cueId = (cur.cueId || 0) + 1; patch.mode = 'single'; patch.playing = true;
  }
  if (req.body.next) patch.nextId = (cur.nextId || 0) + 1;
  res.json(speakerPublic(await db.patchSpeakerState(patch)));
});

// Admin: list / delete recordings
app.get('/api/call/recordings', async (req, res) => {
  noStore(res);
  res.json(await db.listCallRecordings());
});
app.delete('/api/call/recordings/:fileName', async (req, res) => {
  const r = await db.deleteCallRecording(req.params.fileName);
  res.status(r.success ? 200 : 400).json(r);
});

// 404 Error Handler (Catch-all for unmatched routes)
app.use((req, res, next) => {
  res.status(404).render('404', {
    title: '// MEOTTAERO — 404',
    activeMenu: '404'
  });
});

// Export app for serverless environments (Vercel)
export default app;

// Start Server locally
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}
