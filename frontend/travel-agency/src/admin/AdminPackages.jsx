
import { useEffect, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Search,
  MapPin,
  Clock,
  Car,
  Bus,
  Users,
  IndianRupee,
  Package,
  SlidersHorizontal,
  Sparkles,
  RefreshCw,
} from 'lucide-react'
import API_URL from '../services/api'

const PACKAGES_API = `${API_URL}/api/packages`

const emptyForm = {
  name: '',
  country: '',
  description: '',
  duration: '',
  category: 'Domestic',
  image: '',
  vehiclePrices: {
    car: '',
    van: '',
    bus: '',
    tempoTraveller: '',
  },
}

function AdminPackages() {
  const [packages, setPackages] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const token = localStorage.getItem('adminToken')

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const fetchPackages = async () => {
    try {
      setLoading(true)

      const response = await fetch(PACKAGES_API)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load packages')
      }

      const packageList = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
          ? data.data
          : []

      setPackages(packageList)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPackages()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleVehiclePriceChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      vehiclePrices: {
        ...prev.vehiclePrices,
        [name]: value,
      },
    }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setImageFile(null)
    setImagePreview('')
    setEditingId(null)
    setShowForm(false)
  }

  const openAddForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setImageFile(null)
    setImagePreview('')
    setError('')
    setShowForm(true)
  }

  const openEditForm = (pack) => {
    setEditingId(pack._id)

    setForm({
      name: pack.name,
      country: pack.country,
      description: pack.description,
      duration: pack.duration,
      category: pack.category,
      image: pack.image || '',
      vehiclePrices: {
        car: String(pack.vehiclePrices?.car ?? ''),
        van: String(pack.vehiclePrices?.van ?? ''),
        bus: String(pack.vehiclePrices?.bus ?? ''),
        tempoTraveller: String(pack.vehiclePrices?.tempoTraveller ?? ''),
      },
    })

    setImageFile(null)
    setImagePreview(pack.image || '')
    setError('')
    setShowForm(true)

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file')
      e.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5 MB')
      e.target.value = ''
      return
    }

    setError('')
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const uploadPackageImage = async (packageId) => {
    if (!imageFile) return

    const formData = new FormData()
    formData.append('image', imageFile)

    const response = await fetch(
      `${PACKAGES_API}/${packageId}/image`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Image upload failed')
    }

    return data
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (!token) {
        throw new Error('Please login as admin again')
      }

      const vehiclePrices = {
        car: Number(form.vehiclePrices.car),
        van: Number(form.vehiclePrices.van),
        bus: Number(form.vehiclePrices.bus),
        tempoTraveller: Number(form.vehiclePrices.tempoTraveller),
      }

      const response = await fetch(
        editingId
          ? `${PACKAGES_API}/${editingId}`
          : PACKAGES_API,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...form,
            price: 0,
            vehiclePrices,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save package')
      }

      const packageId = editingId || data.package?._id

      if (imageFile && packageId) {
        await uploadPackageImage(packageId)
      }

      resetForm()
      await fetchPackages()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this package?'
    )

    if (!confirmed) return

    try {
      if (!token) {
        throw new Error('Please login as admin again')
      }

      const response = await fetch(`${PACKAGES_API}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      await fetchPackages()
    } catch (err) {
      setError(err.message)
    }
  }

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString('en-IN')}`

  const filteredPackages = packages.filter((pack) => {
    const searchMatch =
      pack.name?.toLowerCase().includes(search.toLowerCase()) ||
      pack.country?.toLowerCase().includes(search.toLowerCase())

    const categoryMatch =
      categoryFilter === 'All' || pack.category === categoryFilter

    return searchMatch && categoryMatch
  })

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-700">
            <Package size={17} />
            PACKAGE MANAGEMENT
          </div>

          <h1 className="text-2xl font-bold text-green-950 sm:text-3xl">
            Manage Packages
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create, update and manage your travel packages.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg"
        >
          <Plus size={20} />
          Add Package
        </button>
      </section>

      {/* Summary */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Packages</p>
              <h2 className="mt-2 text-3xl font-bold text-green-950">
                {packages.length}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
              <Package size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Domestic</p>
              <h2 className="mt-2 text-3xl font-bold text-green-950">
                {packages.filter((p) => p.category === 'Domestic').length}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <MapPin size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">International</p>
              <h2 className="mt-2 text-3xl font-bold text-green-950">
                {packages.filter((p) => p.category === 'International').length}
              </h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <Sparkles size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <X size={19} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-lg"
        >
          <div className="flex items-center justify-between bg-green-950 px-6 py-5 text-white">
            <div>
              <h2 className="text-xl font-bold">
                {editingId ? 'Edit Package' : 'Add New Package'}
              </h2>
              <p className="mt-1 text-sm text-green-200">
                Enter the package information below.
              </p>
            </div>

            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close form"
            >
              <X size={23} />
            </button>
          </div>

          <div className="space-y-7 p-5 sm:p-7">

            {/* Basic Information */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-green-950">
                Package Information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Package Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter package name"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Country / Destination
                  </label>
                  <input
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    placeholder="Enter destination"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Duration
                  </label>
                  <input
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="e.g. 5 Days / 4 Nights"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  >
                    <option value="Domestic">Domestic</option>
                    <option value="International">International</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Vehicle Prices */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-lg font-bold text-green-950">
                Vehicle Prices
              </h3>

              <p className="mb-5 mt-1 text-sm text-gray-500">
                Enter the price for each vehicle for one complete trip,
                not per person.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'car', label: 'Car Price', icon: Car },
                  { name: 'van', label: 'Van Price', icon: Users },
                  { name: 'bus', label: 'Bus Price', icon: Bus },
                  {
                    name: 'tempoTraveller',
                    label: 'Tempo Traveller Price',
                    icon: Car,
                  },
                ].map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.name}
                      className="rounded-xl border border-gray-100 bg-gray-50 p-4"
                    >
                      <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <Icon size={18} className="text-green-700" />
                        {item.label} (Per Trip)
                      </label>

                      <div className="relative">
                        <IndianRupee
                          size={17}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="number"
                          name={item.name}
                          min="0"
                          step="1"
                          value={form.vehiclePrices[item.name]}
                          onChange={handleVehiclePriceChange}
                          placeholder="Enter amount"
                          required
                          className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-9 pr-3 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Image Upload */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="mb-4 text-lg font-bold text-green-950">
                Package Image
              </h3>

              <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-green-200 bg-green-50/60 p-7 text-center transition-all hover:border-green-500 hover:bg-green-50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700 shadow-sm">
                  <ImagePlus size={25} />
                </div>

                <div>
                  <p className="font-semibold text-green-900">
                    {imageFile ? 'Change Selected Image' : 'Choose Package Image'}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    JPG, PNG or WEBP · Maximum 5 MB
                  </p>
                </div>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {imagePreview && (
                <div className="mt-5 rounded-xl border border-gray-100 p-4">
                  <p className="mb-3 text-sm font-semibold text-gray-700">
                    Image Preview
                  </p>

                  <img
                    src={imagePreview}
                    alt="Package preview"
                    className="h-52 w-full rounded-xl object-cover sm:w-96"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null)
                      setImagePreview('')
                      setForm({ ...form, image: '' })
                    }}
                    className="mt-3 text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Remove Image
                  </button>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="border-t border-gray-100 pt-6">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Package Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write package description..."
                required
                rows="4"
                className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            {/* Form Actions */}
            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-6">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-3 font-semibold text-white shadow-md transition-all hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving && (
                  <RefreshCw size={18} className="animate-spin" />
                )}
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Package'
                    : 'Save Package'}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-xl border border-gray-200 px-7 py-3 font-semibold text-gray-600 transition-colors hover:bg-gray-100 disabled:opacity-60"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Search and Filter */}
      <section className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-green-900">
          <SlidersHorizontal size={18} />
          Search & Filter Packages
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search package name or destination..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-600"
          >
            <option value="All">All Categories</option>
            <option value="Domestic">Domestic</option>
            <option value="International">International</option>
          </select>
        </div>
      </section>

      {/* Package List */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-green-950">
              All Packages
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredPackages.length} package(s) found
            </p>
          </div>

          <button
            onClick={fetchPackages}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-96 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-green-200 bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
              <Package size={32} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-green-950">
              No Packages Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another search or add a new travel package.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setCategoryFilter('All')
              }}
              className="mt-5 font-semibold text-green-700 hover:text-green-900"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPackages.map((pack, index) => (
              <div
                key={pack._id}
                style={{ animationDelay: `${index * 80}ms` }}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-fade-up"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-green-50">
                  {pack.image ? (
                    <img
                      src={pack.image}
                      alt={pack.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-green-600">
                      <ImagePlus size={42} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/40 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-full bg-green-900 px-3 py-1.5 text-xs font-semibold text-white shadow">
                    {pack.category}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-green-950">
                    {pack.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={15} className="text-green-700" />
                      {pack.country}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Clock size={15} className="text-green-700" />
                      {pack.duration}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-500">
                    {pack.description}
                  </p>

                  {/* Vehicle Prices */}
                  <div className="mt-5 rounded-xl bg-green-50/80 p-4">
                    <h4 className="mb-3 text-sm font-bold text-green-950">
                      Vehicle Prices
                      <span className="ml-1 font-normal text-gray-500">
                        (Per Trip)
                      </span>
                    </h4>

                    <div className="space-y-2.5 text-sm">
                      {[
                        ['Car', pack.vehiclePrices?.car],
                        ['Van', pack.vehiclePrices?.van],
                        ['Bus', pack.vehiclePrices?.bus],
                        ['Tempo Traveller', pack.vehiclePrices?.tempoTraveller],
                      ].map(([label, price]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="text-gray-600">{label}</span>
                          <span className="font-bold text-green-900">
                            {formatPrice(price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => openEditForm(pack)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-3 text-sm font-semibold text-green-800 transition-all hover:bg-green-100"
                    >
                      <Pencil size={17} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(pack._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-3 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-red-700"
                    >
                      <Trash2 size={17} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminPackages
