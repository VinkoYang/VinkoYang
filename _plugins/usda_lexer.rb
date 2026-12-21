# frozen_string_literal: true

# Rouge lexer for Pixar USD text files (.usda).
#
# Rouge 4.7 ships no USD lexer, so ```usda blocks used to render as plain
# text. This lexer only splits USDA into standard Rouge tokens; the colors
# come from the GitHub theme in _sass/components/_rouge-github*.scss.
#
# Grammar reference: https://openusd.org/release/glossary.html and the
# .usda files written by usd-core 26.11.

require "rouge"

module Rouge
  module Lexers
    class Usda < RegexLexer
      title "USDA"
      desc "Pixar Universal Scene Description, text format (.usda)"
      tag "usda"
      aliases "usd"
      filenames "*.usda"

      # Specifiers, list-op verbs, composition arcs and property qualifiers
      KEYWORDS = Set.new(%w[
        def over class
        prepend append add delete reorder
        references payload inherits specializes subLayers
        variantSet variantSets variants
        rel custom uniform varying config
        apiSchemas kind instanceable active hidden
        defaultPrim upAxis metersPerUnit doc
        startTimeCode endTimeCode timeCodesPerSecond framesPerSecond
      ])

      SCALAR_TYPES = %w[
        bool uchar int uint int64 uint64 half float double timecode
        string token asset opaque dictionary pathExpression
        matrix2d matrix3d matrix4d frame4d
        quatd quatf quath
        double2 double3 double4 float2 float3 float4 half2 half3 half4
        int2 int3 int4
        point3d point3f point3h normal3d normal3f normal3h
        vector3d vector3f vector3h color3d color3f color3h
        color4d color4f color4h texCoord2d texCoord2f texCoord2h
        texCoord3d texCoord3f texCoord3h
      ].freeze

      TYPE_RE = /\b(?:#{SCALAR_TYPES.join("|")})(?:\[\])?(?![\w:])/

      state :root do
        rule %r/\s+/, Text
        rule %r/\A#usda[ \t]+[\d.]+/, Comment::Preproc
        rule %r/#.*$/, Comment::Single
        rule %r/@@@.*?@@@|@[^@\n]*@/, Str::Other
        rule %r/"""(?:\\.|[^\\])*?"""/m, Str::Double
        rule %r/"(?:\\.|[^"\\\n])*"/, Str::Double
        rule %r/'(?:\\.|[^'\\\n])*'/, Str::Single
        rule %r/<[^<>\s]*>/, Name::Label
        rule %r/-?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?\b/, Num
        rule %r/\b(?:true|false|None)\b/, Keyword::Constant
        rule TYPE_RE, Keyword::Type
        rule %r/[A-Za-z_][\w]*(?::[\w]+)*(?:\.(?:timeSamples|connect|spline))?/ do |m|
          word = m[0]
          if KEYWORDS.include?(word)
            token Keyword
          elsif word =~ /\A[A-Z]/
            token Name::Class
          else
            token Name::Attribute
          end
        end
        rule %r/[{}()\[\]=,;:.]/, Punctuation
        rule %r/./, Text
      end
    end
  end
end
